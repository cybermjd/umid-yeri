import React, { useState } from 'react';
import {
  Lock,
  BarChart3,
  Newspaper,
  FolderKanban,
  ShoppingBag,
  Receipt,
  Inbox,
  DatabaseBackup,
  Trash2,
  Plus,
  LogOut,
  CheckCircle2,
  Building,
} from 'lucide-react';

interface AdminPanelProps {
  onDataMutated: () => void;
}

const IMAGE_PRESETS = [
  { label: 'Emalatxana (xalçaçılıq)', value: '/images/shelter-workshop.jpg' },
  { label: 'Yaradıcılıq ustad dərsi', value: '/images/news-art-masterclass.jpg' },
  { label: 'Tədris sinfi', value: '/images/shelter-classroom.jpg' },
  { label: 'Kompüter otağı', value: '/images/shelter-computer.jpg' },
  { label: 'Oyun otağı', value: '/images/shelter-playroom.jpg' },
  { label: 'Yaşıl gələcək (ağacəkmə)', value: '/images/project-green-future.jpg' },
  { label: 'Əl işi keramika fincan', value: '/images/shop-ceramic-mug.jpg' },
  { label: 'Miniatür xalça suveniri', value: '/images/shop-mini-carpet.jpg' },
  { label: 'Ümid Yeri eko-çanta', value: '/images/shop-eco-bag.jpg' },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ onDataMutated }) => {
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState('admin@umidyeri.az');
  const [password, setPassword] = useState('Umid2026!');
  const [loginErr, setLoginErr] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [db, setDb] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<
    'stats' | 'news' | 'projects' | 'shop' | 'ledger' | 'partners' | 'inbox'
  >('stats');
  const [toast, setToast] = useState('');

  // Form states
  const [newsAz, setNewsAz] = useState('');
  const [newsEn, setNewsEn] = useState('');
  const [newsRu, setNewsRu] = useState('');
  const [newsExcerptAz, setNewsExcerptAz] = useState('');
  const [newsCategory, setNewsCategory] = useState('Xəbər');
  const [newsImage, setNewsImage] = useState(IMAGE_PRESETS[0].value);

  const [projTitleAz, setProjTitleAz] = useState('');
  const [projSummaryAz, setProjSummaryAz] = useState('');
  const [projResultsAz, setProjResultsAz] = useState('');
  const [projStatus, setProjStatus] = useState<'ongoing' | 'completed' | 'future'>('ongoing');

  const [prodTitleAz, setProdTitleAz] = useState('');
  const [prodPrice, setProdPrice] = useState('25');
  const [prodStock, setProdStock] = useState('10');
  const [prodMaker, setProdMaker] = useState('Yaradıcılıq dərnəyi');
  const [prodImage, setProdImage] = useState('/images/shop-ceramic-mug.jpg');

  const [partName, setPartName] = useState('');
  const [partCode, setPartCode] = useState('');
  const [partRoleAz, setPartRoleAz] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const refreshAdminDb = async (tok: string) => {
    const res = await fetch('/api/admin/data', {
      headers: { Authorization: `Bearer ${tok}` },
    });
    if (res.ok) {
      setDb(await res.json());
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok) {
      setLoginErr(json.error || 'Giriş xətası');
      return;
    }
    setToken(json.token);
    setDb(json.db);
  };

  const handleSaveStats = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/admin/stats', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(db.stats),
    });
    if (res.ok) {
      notify('Statistik göstəricilər yeniləndi!');
      onDataMutated();
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !newsAz.trim()) return;
    const res = await fetch('/api/admin/news', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        category: newsCategory,
        image: newsImage,
        title: { az: newsAz, en: newsEn || newsAz, ru: newsRu || newsAz },
        excerpt: { az: newsExcerptAz, en: newsExcerptAz, ru: newsExcerptAz },
        body: { az: newsExcerptAz, en: newsExcerptAz, ru: newsExcerptAz },
      }),
    });
    if (res.ok) {
      setNewsAz('');
      setNewsEn('');
      setNewsRu('');
      setNewsExcerptAz('');
      await refreshAdminDb(token);
      onDataMutated();
      notify('Yeni xəbər 3 dildə əlavə olundu!');
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!token) return;
    await fetch(`/api/admin/news/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await refreshAdminDb(token);
    onDataMutated();
    notify('Xəbər silindi.');
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !projTitleAz.trim()) return;
    await fetch('/api/admin/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        status: projStatus,
        title: { az: projTitleAz, en: projTitleAz, ru: projTitleAz },
        summary: { az: projSummaryAz, en: projSummaryAz, ru: projSummaryAz },
        results: { az: projResultsAz, en: projResultsAz, ru: projResultsAz },
      }),
    });
    setProjTitleAz('');
    setProjSummaryAz('');
    setProjResultsAz('');
    await refreshAdminDb(token);
    onDataMutated();
    notify('Layihə əlavə edildi!');
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !prodTitleAz.trim()) return;
    await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        price: Number(prodPrice),
        stock: Number(prodStock),
        maker: prodMaker,
        image: prodImage,
        title: { az: prodTitleAz, en: prodTitleAz, ru: prodTitleAz },
        description: { az: prodMaker, en: prodMaker, ru: prodMaker },
      }),
    });
    setProdTitleAz('');
    await refreshAdminDb(token);
    onDataMutated();
    notify('Yeni mağaza məhsulu əlavə olundu!');
  };

  const handleAddPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !partName.trim()) return;
    await fetch('/api/admin/partners', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: partName,
        shortCode: partCode || partName.slice(0, 6).toUpperCase(),
        role: { az: partRoleAz, en: partRoleAz, ru: partRoleAz },
      }),
    });
    setPartName('');
    setPartCode('');
    setPartRoleAz('');
    await refreshAdminDb(token);
    onDataMutated();
    notify('Tərəfdaş qurum əlavə edildi!');
  };

  const handleBackupDownload = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/backup', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `umid_yeri_ehtiyat_nusxe_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Ehtiyat nüsxə (Backup) yükləndi!');
  };

  if (!token || !db) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-card">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-zinc-900">
            “Ümid Yeri” İdarəetmə Paneli (CMS)
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Proqramçıya müraciət etmədən saytın bütün məzmununun, ianə və satış uçotunun idarə
            edilməsi sistemi.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-zinc-700">E-poçt</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700">Şifrə</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
              />
            </div>
            {loginErr && <p className="text-xs font-semibold text-red-600">{loginErr}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white hover:bg-[#A8262A]"
            >
              Panelə daxil ol
            </button>
          </form>

          <div className="mt-4 rounded-xl border border-zinc-100 bg-zinc-50 p-3 text-[11px] text-zinc-500">
            Təqdimat üçün giriş: <strong className="text-zinc-800">admin@umidyeri.az</strong> /{' '}
            <strong className="text-zinc-800">Umid2026!</strong>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-xs font-semibold text-white shadow-elevated">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            Səlahiyyətli Administrator Rejimi
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            Məzmun və Maliyyə Uçotu İdarəetmə Sistemi
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleBackupDownload}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-[#C63337]"
          >
            <DatabaseBackup className="h-4 w-4 text-[#C63337]" />
            <span>Ehtiyat nüsxə yüklə (JSON)</span>
          </button>
          <button
            type="button"
            onClick={() => setToken(null)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Çıxış</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-3">
        {(
          [
            ['stats', 'Statistika', BarChart3],
            ['news', `Xəbərlər (${db.news.length})`, Newspaper],
            ['projects', `Layihələr (${db.projects.length})`, FolderKanban],
            ['shop', `Mağaza & Sifarişlər (${db.orders.length})`, ShoppingBag],
            ['ledger', `Ayrıca İanə Uçotu (${db.donations.length})`, Receipt],
            ['partners', `Tərəfdaşlar (${db.partners.length})`, Building],
            ['inbox', `Müraciətlər (${db.applications.length})`, Inbox],
          ] as const
        ).map(([k, label, Icon]) => (
          <button
            key={k}
            type="button"
            onClick={() => setActiveTab(k)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
              activeTab === k
                ? 'bg-[#C63337] text-white'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: STATS */}
      {activeTab === 'stats' && (
        <form
          onSubmit={handleSaveStats}
          className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-zinc-900">
            Ana səhifə və nəticə statistikalarının redaktəsi
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                Ümumi dəstək olunan uşaqlar (üst kart)
              </label>
              <input
                type="text"
                value={db.stats.supportedTotal}
                onChange={(e) =>
                  setDb({ ...db, stats: { ...db.stats, supportedTotal: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                Reabilitasiya keçən uşaqlar
              </label>
              <input
                type="text"
                value={db.stats.rehabilitatedCount}
                onChange={(e) =>
                  setDb({ ...db, stats: { ...db.stats, rehabilitatedCount: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                Fəaliyyət təcrübəsi
              </label>
              <input
                type="text"
                value={db.stats.yearsExperience}
                onChange={(e) =>
                  setDb({ ...db, stats: { ...db.stats, yearsExperience: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600">Tərəfdaş sayı</label>
              <input
                type="text"
                value={db.stats.partnersCount}
                onChange={(e) =>
                  setDb({ ...db, stats: { ...db.stats, partnersCount: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600">Uğurlu layihələr</label>
              <input
                type="text"
                value={db.stats.projectsCount}
                onChange={(e) =>
                  setDb({ ...db, stats: { ...db.stats, projectsCount: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600">
                Hazırda sığınacaqda yaşayan uşaqlar
              </label>
              <input
                type="number"
                value={db.stats.currentResidents}
                onChange={(e) =>
                  setDb({
                    ...db,
                    stats: { ...db.stats, currentResidents: Number(e.target.value) },
                  })
                }
                className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#C63337] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A]"
          >
            Dəyişiklikləri yadda saxla
          </button>
        </form>
      )}

      {/* TAB 2: NEWS CRUD (AZ / EN / RU) */}
      {activeTab === 'news' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddNews}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-white p-5 space-y-3"
          >
            <h2 className="text-base font-bold text-zinc-900">Yeni xəbər əlavə et (3 dildə)</h2>
            <input
              type="text"
              required
              value={newsAz}
              onChange={(e) => setNewsAz(e.target.value)}
              placeholder="Başlıq (Azərbaycan dilində) *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={newsEn}
              onChange={(e) => setNewsEn(e.target.value)}
              placeholder="Title (English - istəyə bağlı)"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={newsRu}
              onChange={(e) => setNewsRu(e.target.value)}
              placeholder="Заголовок (Русский - istəyə bağlı)"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newsCategory}
                onChange={(e) => setNewsCategory(e.target.value)}
                placeholder="Kateqoriya"
                className="rounded-xl border border-zinc-200 px-3 py-2 text-xs"
              />
              <select
                value={newsImage}
                onChange={(e) => setNewsImage(e.target.value)}
                className="rounded-xl border border-zinc-200 bg-white px-2.5 py-2 text-xs"
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={newsExcerptAz}
              onChange={(e) => setNewsExcerptAz(e.target.value)}
              placeholder="Xəbərin mətni *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C63337] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Xəbəri dərc et</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {db.news.map((n: any) => (
              <div
                key={n.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={n.image} alt="" className="h-12 w-12 rounded-lg object-cover shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-zinc-400">
                      {n.date} • {n.category}
                    </div>
                    <div className="truncate text-xs font-bold text-zinc-900">{n.title.az}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteNews(n.id)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTS */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddProject}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-white p-5 space-y-3"
          >
            <h2 className="text-base font-bold text-zinc-900">Yeni layihə əlavə et</h2>
            <input
              type="text"
              required
              value={projTitleAz}
              onChange={(e) => setProjTitleAz(e.target.value)}
              placeholder="Layihənin adı *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <select
              value={projStatus}
              onChange={(e) =>
                setProjStatus(e.target.value as 'ongoing' | 'completed' | 'future')
              }
              className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs"
            >
              <option value="ongoing">Davam edən layihə</option>
              <option value="completed">Tamamlanmış layihə</option>
              <option value="future">Gələcək inkişaf layihəsi</option>
            </select>
            <textarea
              rows={2}
              required
              value={projSummaryAz}
              onChange={(e) => setProjSummaryAz(e.target.value)}
              placeholder="Qısa təsvir *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={projResultsAz}
              onChange={(e) => setProjResultsAz(e.target.value)}
              placeholder="Əldə olunan nəticələr"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#C63337] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Layihəni əlavə et
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {db.projects.map((p: any) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#C63337]">{p.status}</span>
                  <h3 className="text-xs font-bold text-zinc-900">{p.title.az}</h3>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/projects/${p.id}`, {
                      method: 'DELETE',
                      headers: { Authorization: `Bearer ${token}` },
                    });
                    await refreshAdminDb(token);
                    onDataMutated();
                  }}
                  className="p-2 text-zinc-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SHOP PRODUCTS & ORDERS */}
      {activeTab === 'shop' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-white p-5 space-y-3"
            >
              <h2 className="text-base font-bold text-zinc-900">Mağazaya yeni əl işi əlavə et</h2>
              <input
                type="text"
                required
                value={prodTitleAz}
                onChange={(e) => setProdTitleAz(e.target.value)}
                placeholder="Məhsulun adı *"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="Qiymət (AZN)"
                  className="rounded-xl border border-zinc-200 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  required
                  value={prodStock}
                  onChange={(e) => setProdStock(e.target.value)}
                  placeholder="Stok sayı"
                  className="rounded-xl border border-zinc-200 px-3 py-2 text-xs"
                />
              </div>
              <input
                type="text"
                value={prodMaker}
                onChange={(e) => setProdMaker(e.target.value)}
                placeholder="Hazırlayan emalatxana / müəllif"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
              />
              <select
                value={prodImage}
                onChange={(e) => setProdImage(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs"
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-xl bg-[#C63337] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Məhsulu əlavə et
              </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-base font-bold text-zinc-900">
                Daxil olan mağaza sifarişləri (Ayrıca Satış Uçotu)
              </h2>
              <div className="mt-4 space-y-3">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {db.orders.map((ord: any) => (
                  <div
                    key={ord.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 text-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="font-mono font-bold text-zinc-900">{ord.id}</span> •{' '}
                      <span className="font-semibold">{ord.customerName}</span> ({ord.phone})
                      <div className="text-zinc-500">
                        Məbləğ: <strong className="text-[#C63337]">{ord.total} AZN</strong> •{' '}
                        {ord.address}
                      </div>
                    </div>
                    <select
                      value={ord.status}
                      onChange={async (e) => {
                        await fetch(`/api/admin/orders/${ord.id}`, {
                          method: 'PUT',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({ status: e.target.value }),
                        });
                        await refreshAdminDb(token);
                        notify('Sifariş statusu yeniləndi!');
                      }}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option>Yeni</option>
                      <option>Hazırlanır</option>
                      <option>Çatdırıldı</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SEPARATE DONATION LEDGER */}
      {activeTab === 'ledger' && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-base font-bold text-zinc-900">
            Onlayn İanə Əməliyyatlarının Ayrıca Reyestri
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-2.5 pr-4">Qəbz №</th>
                  <th className="py-2.5 pr-4">İanəçi</th>
                  <th className="py-2.5 pr-4">Məbləğ</th>
                  <th className="py-2.5 pr-4">Növ</th>
                  <th className="py-2.5 pr-4">Təyinat</th>
                  <th className="py-2.5 pr-4">Ödəniş üsulu</th>
                  <th className="py-2.5">Tarix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {db.donations.map((d: any) => (
                  <tr key={d.id}>
                    <td className="py-2.5 pr-4 font-mono font-semibold">{d.id}</td>
                    <td className="py-2.5 pr-4 font-medium text-zinc-900">{d.donorName}</td>
                    <td className="py-2.5 pr-4 font-bold text-[#C63337]">{d.amount} AZN</td>
                    <td className="py-2.5 pr-4">
                      {d.frequency === 'monthly' ? 'Aylıq' : 'Birdəfəlik'}
                    </td>
                    <td className="py-2.5 pr-4 text-zinc-600">{d.purpose}</td>
                    <td className="py-2.5 pr-4 font-mono text-zinc-500">{d.paymentMethod}</td>
                    <td className="py-2.5 text-zinc-400">{d.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: PARTNERS */}
      {activeTab === 'partners' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddPartner}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-white p-5 space-y-3"
          >
            <h2 className="text-base font-bold text-zinc-900">Yeni tərəfdaş əlavə et</h2>
            <input
              type="text"
              required
              value={partName}
              onChange={(e) => setPartName(e.target.value)}
              placeholder="Tərəfdaş qurumun tam adı *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={partCode}
              onChange={(e) => setPartCode(e.target.value)}
              placeholder="Qısa loqo nişanı (məs: PAŞA)"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              required
              value={partRoleAz}
              onChange={(e) => setPartRoleAz(e.target.value)}
              placeholder="Əməkdaşlıq istiqaməti *"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#C63337] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Əlavə et
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {db.partners.map((p: any) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-3.5 text-xs"
              >
                <div>
                  <strong className="text-zinc-900">{p.name}</strong> ({p.shortCode})
                  <p className="text-zinc-500">{p.role.az}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/partners/${p.id}`, {
                      method: 'DELETE',
                      headers: { Authorization: `Bearer ${token}` },
                    });
                    await refreshAdminDb(token);
                    onDataMutated();
                  }}
                  className="p-2 text-zinc-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: INCOMING APPLICATIONS & SUBSCRIBERS */}
      {activeTab === 'inbox' && (
        <div className="space-y-4">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {db.applications.map((app: any) => (
            <div
              key={app.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs sm:flex-row sm:items-center"
            >
              <div>
                <span className="rounded bg-[#FCF2F2] px-2 py-0.5 font-bold uppercase text-[#C63337]">
                  {app.type}
                </span>
                <span className="ml-2 text-zinc-400">{app.createdAt}</span>
                <h3 className="mt-1 text-sm font-bold text-zinc-900">
                  {app.fullName} — {app.phone} ({app.email})
                </h3>
                {(app.tier || app.area) && (
                  <p className="font-semibold text-zinc-700">
                    {app.tier || app.area} {app.cardNumber ? `• Kart: ${app.cardNumber}` : ''}
                  </p>
                )}
                {app.message && <p className="mt-1 text-zinc-600">{app.message}</p>}
              </div>

              <select
                value={app.status}
                onChange={async (e) => {
                  await fetch(`/api/admin/applications/${app.id}`, {
                    method: 'PUT',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ status: e.target.value }),
                  });
                  await refreshAdminDb(token);
                  notify('Müraciət statusu yeniləndi!');
                }}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold"
              >
                <option>Yeni</option>
                <option>Baxılır</option>
                <option>Təsdiqləndi</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
