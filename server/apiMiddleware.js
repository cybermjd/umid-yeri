import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { initialSeedData } from '../data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, '../data/db.json');

const ADMIN_EMAIL = 'admin@umidyeri.az';
const ADMIN_PASS = 'Umid2026!';
const activeTokens = new Set(['demo-director-session-2026']);

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(initialSeedData, null, 2), 'utf-8');
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialSeedData, null, 2), 'utf-8');
    return JSON.parse(JSON.stringify(initialSeedData));
  }
}

function saveDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function nowFormatted() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token || !activeTokens.has(token)) {
    return res.status(401).json({ error: 'İcazəsiz giriş. Zəhmət olmasa administrator kimi daxil olun.' });
  }
  next();
}

export function createApiRouter() {
  const router = express.Router();
  router.use(express.json({ limit: '5mb' }));

  // Public site bootstrap
  router.get('/bootstrap', (_req, res) => {
    const db = ensureDb();
    const donationSum = (db.donations || []).reduce((acc, d) => acc + (Number(d.amount) || 0), 0);
    const orderSum = (db.orders || []).reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    res.json({
      stats: db.stats,
      activities: db.activities,
      developmentPath: db.developmentPath,
      freeRubrics: db.freeRubrics,
      news: db.news,
      projects: db.projects,
      products: db.products,
      reports: db.reports,
      partners: db.partners,
      mediaGallery: db.mediaGallery,
      mediaVideos: db.mediaVideos,
      pressMentions: db.pressMentions,
      transparencySummary: {
        onlineDonationsCount: (db.donations || []).length,
        onlineDonationsTotal: donationSum,
        shopOrdersCount: (db.orders || []).length,
        shopSalesTotal: orderSum,
      },
    });
  });

  // Online Donation
  router.post('/donate', (req, res) => {
    const db = ensureDb();
    const { donorName, amount, frequency, purpose, cardLast4, anonymous } = req.body || {};
    const numAmount = Math.max(1, Number(amount) || 10);
    const id = `DON-2026-${Math.floor(1050 + Math.random() * 8900)}`;
    const record = {
      id,
      donorName: anonymous ? 'Anonim Xeyriyyəçi' : (donorName || 'Xeyriyyəçi Dost').trim(),
      amount: numAmount,
      currency: 'AZN',
      frequency: frequency === 'monthly' ? 'monthly' : 'once',
      purpose: purpose || 'Ümumi sosial müdafiə və qayğı',
      paymentMethod: `Kart **** ${String(cardLast4 || '4242').slice(-4)}`,
      createdAt: nowFormatted(),
      status: 'Təsdiqləndi',
    };
    db.donations.unshift(record);
    saveDb(db);
    res.json({ ok: true, receipt: record });
  });

  // Online Charity Shop Order
  router.post('/orders', (req, res) => {
    const db = ensureDb();
    const { customerName, phone, address, items, cardLast4 } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Səbət boşdur.' });
    }
    let total = 0;
    const normalizedItems = items.map((item) => {
      const prod = db.products.find((p) => p.id === item.id);
      const qty = Math.max(1, Number(item.qty) || 1);
      const price = prod ? Number(prod.price) : Number(item.price) || 0;
      if (prod && prod.stock >= qty) {
        prod.stock -= qty;
      }
      total += price * qty;
      return {
        id: item.id,
        title: prod ? prod.title.az : item.title || 'Məhsul',
        qty,
        price,
      };
    });
    const order = {
      id: `ORD-2026-${Math.floor(310 + Math.random() * 680)}`,
      customerName: (customerName || 'Müştəri').trim(),
      phone: (phone || '').trim(),
      address: (address || 'Bakı şəhəri').trim(),
      items: normalizedItems,
      total,
      paymentMethod: `Bank kartı **** ${String(cardLast4 || '5103').slice(-4)}`,
      createdAt: nowFormatted(),
      status: 'Yeni',
    };
    db.orders.unshift(order);
    saveDb(db);
    res.json({ ok: true, order, products: db.products });
  });

  // Volunteer, Partnership, Friend Card, Contact applications
  router.post('/applications', (req, res) => {
    const db = ensureDb();
    const { type, fullName, email, phone, area, tier, message } = req.body || {};
    const cardNumber =
      type === 'friend-card' ? `UY-2026-${Math.floor(1000 + Math.random() * 8999)}` : undefined;
    const entry = {
      id: `APP-2026-${String(db.applications.length + 10).padStart(2, '0')}`,
      type: type || 'contact',
      fullName: (fullName || '').trim(),
      email: (email || '').trim(),
      phone: (phone || '').trim(),
      area: area || undefined,
      tier: tier || undefined,
      cardNumber,
      message: (message || '').trim(),
      createdAt: nowFormatted(),
      status: 'Yeni',
    };
    db.applications.unshift(entry);
    saveDb(db);
    res.json({ ok: true, application: entry });
  });

  // Newsletter subscription
  router.post('/subscribe', (req, res) => {
    const db = ensureDb();
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Düzgün e-poçt ünvanı daxil edin.' });
    }
    if (!db.subscribers.some((s) => s.email.toLowerCase() === email)) {
      db.subscribers.unshift({ email, createdAt: nowFormatted().slice(0, 10) });
      saveDb(db);
    }
    res.json({ ok: true });
  });

  // Admin Login
  router.post('/admin/login', (req, res) => {
    const { email, password } = req.body || {};
    if (
      String(email || '').trim().toLowerCase() === ADMIN_EMAIL &&
      String(password || '') === ADMIN_PASS
    ) {
      const token = crypto.randomBytes(20).toString('hex');
      activeTokens.add(token);
      const db = ensureDb();
      return res.json({
        ok: true,
        token,
        adminUser: {
          name: 'İdarəetmə Paneli (Baş Administrator)',
          email: ADMIN_EMAIL,
          role: 'Tam səlahiyyətli redaktor',
        },
        db,
      });
    }
    return res.status(401).json({ error: 'E-poçt və ya şifrə yanlışdır.' });
  });

  router.get('/admin/data', requireAdmin, (_req, res) => {
    res.json(ensureDb());
  });

  router.put('/admin/stats', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.stats = { ...db.stats, ...(req.body || {}) };
    saveDb(db);
    res.json({ ok: true, stats: db.stats });
  });

  // News CRUD
  router.post('/admin/news', requireAdmin, (req, res) => {
    const db = ensureDb();
    const body = req.body || {};
    const item = {
      id: `news-${Date.now()}`,
      date: body.date || nowFormatted().slice(0, 10),
      category: body.category || 'Xəbər',
      image: body.image || '/images/shelter-workshop.jpg',
      featured: Boolean(body.featured),
      title: {
        az: body.title?.az || 'Yeni xəbər',
        en: body.title?.en || body.title?.az || 'New Update',
        ru: body.title?.ru || body.title?.az || 'Новость',
      },
      excerpt: {
        az: body.excerpt?.az || '',
        en: body.excerpt?.en || body.excerpt?.az || '',
        ru: body.excerpt?.ru || body.excerpt?.az || '',
      },
      body: {
        az: body.body?.az || body.excerpt?.az || '',
        en: body.body?.en || body.excerpt?.en || body.body?.az || '',
        ru: body.body?.ru || body.excerpt?.ru || body.body?.az || '',
      },
    };
    db.news.unshift(item);
    saveDb(db);
    res.json({ ok: true, news: db.news });
  });

  router.put('/admin/news/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    const idx = db.news.findIndex((n) => n.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Xəbər tapılmadı.' });
    db.news[idx] = { ...db.news[idx], ...req.body };
    saveDb(db);
    res.json({ ok: true, news: db.news });
  });

  router.delete('/admin/news/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.news = db.news.filter((n) => n.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true, news: db.news });
  });

  // Projects CRUD
  router.post('/admin/projects', requireAdmin, (req, res) => {
    const db = ensureDb();
    const b = req.body || {};
    db.projects.unshift({
      id: `proj-${Date.now()}`,
      status: b.status || 'ongoing',
      date: b.date || '2026',
      beneficiaries: b.beneficiaries || '50+ uşaq',
      image: b.image || '/images/project-green-future.jpg',
      title: {
        az: b.title?.az || 'Yeni layihə',
        en: b.title?.en || b.title?.az || 'New Project',
        ru: b.title?.ru || b.title?.az || 'Новый проект',
      },
      summary: {
        az: b.summary?.az || '',
        en: b.summary?.en || b.summary?.az || '',
        ru: b.summary?.ru || b.summary?.az || '',
      },
      results: {
        az: b.results?.az || '',
        en: b.results?.en || b.results?.az || '',
        ru: b.results?.ru || b.results?.az || '',
      },
    });
    saveDb(db);
    res.json({ ok: true, projects: db.projects });
  });

  router.delete('/admin/projects/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.projects = db.projects.filter((p) => p.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true, projects: db.projects });
  });

  // Shop Products CRUD
  router.post('/admin/products', requireAdmin, (req, res) => {
    const db = ensureDb();
    const b = req.body || {};
    db.products.unshift({
      id: `prod-${Date.now()}`,
      price: Math.max(1, Number(b.price) || 20),
      stock: Math.max(0, Number(b.stock) || 10),
      maker: b.maker || 'Uşaqların yaradıcılıq emalatxanası',
      category: b.category || 'Əl işi',
      image: b.image || '/images/shop-ceramic-mug.jpg',
      title: {
        az: b.title?.az || 'Yeni əl işi məhsul',
        en: b.title?.en || b.title?.az || 'New Handmade Item',
        ru: b.title?.ru || b.title?.az || 'Новое изделие',
      },
      description: {
        az: b.description?.az || '',
        en: b.description?.en || b.description?.az || '',
        ru: b.description?.ru || b.description?.az || '',
      },
    });
    saveDb(db);
    res.json({ ok: true, products: db.products });
  });

  router.put('/admin/products/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    const idx = db.products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Məhsul tapılmadı.' });
    db.products[idx] = { ...db.products[idx], ...req.body };
    saveDb(db);
    res.json({ ok: true, products: db.products });
  });

  router.delete('/admin/products/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.products = db.products.filter((p) => p.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true, products: db.products });
  });

  // Update Order & Application statuses
  router.put('/admin/orders/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    const ord = db.orders.find((o) => o.id === req.params.id);
    if (ord && req.body?.status) ord.status = req.body.status;
    saveDb(db);
    res.json({ ok: true, orders: db.orders });
  });

  router.put('/admin/applications/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    const app = db.applications.find((a) => a.id === req.params.id);
    if (app && req.body?.status) app.status = req.body.status;
    saveDb(db);
    res.json({ ok: true, applications: db.applications });
  });

  // Partners & Reports management
  router.post('/admin/partners', requireAdmin, (req, res) => {
    const db = ensureDb();
    const b = req.body || {};
    db.partners.push({
      id: `part-${Date.now()}`,
      name: b.name || 'Yeni Tərəfdaş',
      shortCode: b.shortCode || 'TƏRƏFDAŞ',
      category: b.category || 'corporate',
      role: {
        az: b.role?.az || '',
        en: b.role?.en || b.role?.az || '',
        ru: b.role?.ru || b.role?.az || '',
      },
    });
    saveDb(db);
    res.json({ ok: true, partners: db.partners });
  });

  router.delete('/admin/partners/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.partners = db.partners.filter((p) => p.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true, partners: db.partners });
  });

  router.post('/admin/reports', requireAdmin, (req, res) => {
    const db = ensureDb();
    const b = req.body || {};
    db.reports.unshift({
      id: `rep-${Date.now()}`,
      type: b.type || 'monthly',
      year: b.year || 'Noyabr 2026',
      pages: b.pages || 'PDF Sənəd',
      fileUrl: b.fileUrl || '/reports/Umid_Yeri_Ayliq_Seffafliq_Hesabati_Oktyabr_2026.pdf',
      totalIncome: b.totalIncome || 'Hesabat',
      title: {
        az: b.title?.az || 'Yeni şəffaflıq hesabatı',
        en: b.title?.en || b.title?.az || 'Transparency Report',
        ru: b.title?.ru || b.title?.az || 'Отчёт о прозрачности',
      },
      summary: {
        az: b.summary?.az || '',
        en: b.summary?.en || b.summary?.az || '',
        ru: b.summary?.ru || b.summary?.az || '',
      },
    });
    saveDb(db);
    res.json({ ok: true, reports: db.reports });
  });

  router.delete('/admin/reports/:id', requireAdmin, (req, res) => {
    const db = ensureDb();
    db.reports = db.reports.filter((r) => r.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true, reports: db.reports });
  });

  // Full Database Backup Download
  router.get('/admin/backup', requireAdmin, (_req, res) => {
    const db = ensureDb();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="umid_yeri_backup_${new Date().toISOString().slice(0, 10)}.json"`
    );
    res.send(JSON.stringify(db, null, 2));
  });

  return router;
}
