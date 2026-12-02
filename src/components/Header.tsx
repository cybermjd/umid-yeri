import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Home,
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { BootstrapData, Lang, PageRoute } from '../types';
import { uiText } from '../i18n/translations';

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  route: PageRoute;
  navigate: (r: PageRoute, subTarget?: string) => void;
  onOpenDonate: () => void;
  onOpenCart: () => void;
  cartCount: number;
  data: BootstrapData;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  route,
  navigate,
  onOpenDonate,
  onOpenCart,
  cartCount,
  data,
}) => {
  const t = uiText[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: Array<{
      id: string;
      type: string;
      title: string;
      route: PageRoute;
      sub?: string;
    }> = [];

    data.news.forEach((n) => {
      if (
        n.title[lang].toLowerCase().includes(q) ||
        n.excerpt[lang].toLowerCase().includes(q)
      ) {
        results.push({
          id: n.id,
          type: lang === 'az' ? 'Xəbər' : lang === 'en' ? 'News' : 'Новость',
          title: n.title[lang],
          route: 'media',
          sub: n.id,
        });
      }
    });

    data.projects.forEach((p) => {
      if (
        p.title[lang].toLowerCase().includes(q) ||
        p.summary[lang].toLowerCase().includes(q)
      ) {
        results.push({
          id: p.id,
          type: lang === 'az' ? 'Layihə' : lang === 'en' ? 'Project' : 'Проект',
          title: p.title[lang],
          route: 'projects',
        });
      }
    });

    data.activities.forEach((a) => {
      if (
        a.title[lang].toLowerCase().includes(q) ||
        a.summary[lang].toLowerCase().includes(q)
      ) {
        results.push({
          id: a.id,
          type: lang === 'az' ? 'Fəaliyyət' : lang === 'en' ? 'Service' : 'Направление',
          title: a.title[lang],
          route: 'activities',
        });
      }
    });

    data.freeRubrics.forEach((r) => {
      if (
        r.title[lang].toLowerCase().includes(q) ||
        r.subtitle[lang].toLowerCase().includes(q)
      ) {
        results.push({
          id: r.id,
          type: lang === 'az' ? 'Rubrika' : lang === 'en' ? 'Column' : 'Рубрика',
          title: `${r.title[lang]} — ${r.subtitle[lang]}`,
          route: 'rubrics',
          sub: r.id,
        });
      }
    });

    data.products.forEach((p) => {
      if (p.title[lang].toLowerCase().includes(q)) {
        results.push({
          id: p.id,
          type: lang === 'az' ? 'Mağaza' : lang === 'en' ? 'Shop' : 'Магазин',
          title: `${p.title[lang]} (${p.price} ₼)`,
          route: 'shop',
        });
      }
    });

    data.reports.forEach((rep) => {
      if (rep.title[lang].toLowerCase().includes(q)) {
        results.push({
          id: rep.id,
          type: 'PDF Hesabat',
          title: rep.title[lang],
          route: 'results',
        });
      }
    });

    return results.slice(0, 7);
  }, [searchQuery, data, lang]);

  const navItems: Array<{
    key: PageRoute;
    label: string;
    icon?: boolean;
    children?: Array<{ label: string; route: PageRoute; sub?: string }>;
  }> = [
    { key: 'home', label: t.navHome, icon: true },
    {
      key: 'about',
      label: t.navAbout,
      children: [
        {
          label: lang === 'az' ? 'Yaranma tarixi və tarixçə' : lang === 'en' ? 'History & Origins' : 'История создания',
          route: 'about',
          sub: 'history',
        },
        {
          label: lang === 'az' ? 'Missiya və məqsədlər' : lang === 'en' ? 'Mission & Goals' : 'Миссия и цели',
          route: 'about',
          sub: 'mission',
        },
        {
          label: lang === 'az' ? 'Prinsiplər və dəyərlər' : lang === 'en' ? 'Principles & Values' : 'Принципы и ценности',
          route: 'about',
          sub: 'values',
        },
        {
          label: lang === 'az' ? 'Rəhbərlik və komanda' : lang === 'en' ? 'Leadership & Team' : 'Руководство и команда',
          route: 'about',
          sub: 'team',
        },
        {
          label: lang === 'az' ? 'Hüquqi məlumatlar' : lang === 'en' ? 'Legal Information' : 'Юридические сведения',
          route: 'about',
          sub: 'legal',
        },
      ],
    },
    {
      key: 'activities',
      label: t.navActivities,
      children: [
        ...data.activities.slice(0, 5).map((a) => ({
          label: a.title[lang],
          route: 'activities' as PageRoute,
          sub: a.id,
        })),
        {
          label: lang === 'az' ? 'Uşağın inkişaf yolu (6 mərhələ)' : lang === 'en' ? 'Child’s Development Path' : 'Путь развития ребёнка',
          route: 'pathway' as PageRoute,
        },
      ],
    },
    { key: 'projects', label: t.navProjects },
    { key: 'results', label: t.navResults },
    { key: 'partners', label: t.navPartners },
    {
      key: 'media',
      label: t.navMedia,
      children: [
        { label: lang === 'az' ? 'Xəbərlər və elanlar' : lang === 'en' ? 'News & Updates' : 'Новости и анонсы', route: 'media', sub: 'news' },
        { label: lang === 'az' ? 'Fotoqalereya' : lang === 'en' ? 'Photo Gallery' : 'Фотогалерея', route: 'media', sub: 'photos' },
        { label: lang === 'az' ? 'Video materiallar' : lang === 'en' ? 'Videos' : 'Видеоматериалы', route: 'media', sub: 'videos' },
        { label: lang === 'az' ? 'Mətbuatda “Ümid Yeri”' : lang === 'en' ? 'In the Press' : 'СМИ о нас', route: 'media', sub: 'press' },
      ],
    },
    {
      key: 'rubrics',
      label: t.navRubrics,
      children: data.freeRubrics.map((r) => ({
        label: r.title[lang],
        route: 'rubrics' as PageRoute,
        sub: r.id,
      })),
    },
    { key: 'shop', label: t.navShop },
    { key: 'contact', label: t.navContact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Official Brand + Language, Search, Socials, Cart & Donate */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Official Logo + Title */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex items-center gap-3.5 text-left focus:outline-none"
          >
            <img
              src="/images/logo.png"
              alt="Ümid Yeri Cəmiyyəti rəsmi loqosu"
              className="h-12 w-auto object-contain sm:h-14"
            />
            <div className="hidden border-l border-zinc-200 pl-3.5 sm:block">
              <div className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-[#C63337] transition-colors">
                Ümid Yeri
              </div>
              <div className="text-xs text-zinc-500">{t.slogan}</div>
            </div>
          </button>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher AZ | EN | RU */}
            <div
              role="group"
              aria-label="Dil seçimi"
              className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-xs font-semibold"
            >
              {(['az', 'en', 'ru'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-2 py-1 uppercase transition-colors ${
                    lang === code
                      ? 'bg-white text-[#C63337] shadow-subtle'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Search Input (Desktop) */}
            <div ref={searchBoxRef} className="relative hidden md:block">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-44 rounded-lg border border-zinc-200 bg-zinc-50/80 py-1.5 pl-3 pr-8 text-xs text-zinc-800 placeholder:text-zinc-400 focus:w-60 focus:border-[#C63337] focus:bg-white focus:outline-none transition-all duration-200"
                />
                <Search className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-zinc-400" />
              </div>

              {searchOpen && searchQuery.trim().length >= 2 && (
                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-elevated z-50">
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-zinc-500">
                      {lang === 'az'
                        ? 'Uyğun nəticə tapılmadı.'
                        : lang === 'en'
                        ? 'No matching results found.'
                        : 'Ничего не найдено.'}
                    </div>
                  ) : (
                    <div className="divide-y divide-zinc-100">
                      {searchResults.map((res) => (
                        <button
                          key={`${res.type}-${res.id}`}
                          type="button"
                          onClick={() => {
                            navigate(res.route, res.sub);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-start justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-zinc-50"
                        >
                          <div>
                            <span className="inline-block rounded bg-[#FCF2F2] px-1.5 py-0.5 text-[10px] font-semibold text-[#C63337]">
                              {res.type}
                            </span>
                            <p className="mt-1 line-clamp-1 text-xs font-medium text-zinc-800">
                              {res.title}
                            </p>
                          </div>
                          <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Official Social Links (Clean SVG icons) */}
            <div className="hidden xl:flex items-center gap-1.5 border-l border-zinc-200 pl-3">
              <a
                href="https://www.facebook.com/umudyerimiz/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/umid_yeri_usaqlar_evi/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={t.cartTitle}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C63337] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary Donate CTA */}
            <button
              type="button"
              onClick={onOpenDonate}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#C63337] px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#A8262A] sm:px-3.5 transition-colors"
            >
              <Heart className="h-3.5 w-3.5 shrink-0 fill-current" />
              <span>{t.donateBtn}</span>
            </button>

            {/* Mobile Burger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menyu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav
          aria-label="Əsas menyu"
          className="hidden lg:flex items-center justify-between border-t border-zinc-100 py-2"
        >
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                route === item.key || (item.key === 'activities' && route === 'pathway');
              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.key)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      navigate(item.key);
                      setOpenDropdown(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C63337] text-white shadow-sm'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                    }`}
                  >
                    {item.icon && <Home className="h-3.5 w-3.5" />}
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown
                        className={`h-3 w-3 opacity-70 transition-transform ${
                          openDropdown === item.key ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>

                  {item.children && openDropdown === item.key && (
                    <div className="absolute left-0 top-full pt-1.5 z-50">
                      <div className="w-64 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-elevated">
                        {item.children.map((sub, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              navigate(sub.route, sub.sub);
                              setOpenDropdown(null);
                            }}
                            className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-zinc-700 hover:bg-[#FCF2F2] hover:text-[#C63337] transition-colors"
                          >
                            <span className="line-clamp-1">{sub.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Subtle Staff Admin Quick Access */}
          <button
            type="button"
            onClick={() => navigate('admin')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
              route === 'admin'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700'
            }`}
            title={t.adminPanel}
          >
            <Lock className="h-3 w-3" />
            <span>CMS</span>
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="mb-3 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-3 pr-9 text-sm focus:border-[#C63337] focus:bg-white focus:outline-none"
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-zinc-400" />
            {searchQuery.trim().length >= 2 && searchResults.length > 0 && (
              <div className="mt-1 rounded-lg border border-zinc-200 bg-white divide-y divide-zinc-100">
                {searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      navigate(res.route, res.sub);
                      setSearchQuery('');
                      setMobileOpen(false);
                    }}
                    className="block w-full px-3 py-2 text-left text-xs text-zinc-800 hover:bg-zinc-50"
                  >
                    <span className="font-semibold text-[#C63337] mr-1.5">[{res.type}]</span>
                    {res.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  navigate(item.key);
                  setMobileOpen(false);
                }}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  route === item.key
                    ? 'bg-[#C63337] text-white'
                    : 'bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                }`}
              >
                {item.icon && <Home className="h-4 w-4" />}
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                navigate('support');
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#FCF2F2] px-3 py-2.5 text-left text-sm font-semibold text-[#C63337]"
            >
              <span>{t.friendCardTitle}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('admin');
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2.5 text-left text-sm font-medium text-zinc-600"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{t.adminPanel}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
