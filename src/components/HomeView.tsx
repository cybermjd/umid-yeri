import React, { useState } from 'react';
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Users,
  Home as HomeIcon,
  Handshake,
  Star,
  Mail,
  Play,
  Calendar,
  FileText,
  Download,
  HeartHandshake,
  Briefcase,
  Brain,
  GraduationCap,
  Sprout,
  Megaphone,
  Check,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  BootstrapData,
  FreeRubricItem,
  Lang,
  NewsItem,
  PageRoute,
  ProductItem,
  VideoItem,
} from '../types';
import { uiText } from '../i18n/translations';
import { tr } from '../i18n/tr';

interface HomeViewProps {
  lang: Lang;
  data: BootstrapData;
  navigate: (r: PageRoute, sub?: string) => void;
  onOpenDonate: () => void;
  onAddToCart: (p: ProductItem) => void;
}

const rubricIconMap: Record<string, React.ReactNode> = {
  heartHandshake: <HeartHandshake className="h-5 w-5 text-[#C63337]" />,
  briefcase: <Briefcase className="h-5 w-5 text-amber-700" />,
  brain: <Brain className="h-5 w-5 text-amber-600" />,
  graduationCap: <GraduationCap className="h-5 w-5 text-[#C63337]" />,
  star: <Star className="h-5 w-5 text-amber-500" />,
  sprout: <Sprout className="h-5 w-5 text-emerald-700" />,
  megaphone: <Megaphone className="h-5 w-5 text-zinc-700" />,
};

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  data,
  navigate,
  onOpenDonate,
  onAddToCart,
}) => {
  const t = uiText[lang];
  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [readingRubric, setReadingRubric] = useState<FreeRubricItem | null>(null);
  const [readingNews, setReadingNews] = useState<NewsItem | null>(null);
  const [playingVideo, setPlayingVideo] = useState<VideoItem | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.includes('@')) return;
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: subEmail }),
    });
    if (res.ok) {
      setSubDone(true);
      setSubEmail('');
    }
  };

  const featuredNews = data.news[0];
  const featuredProject = data.projects[0];
  const featuredVideo = data.mediaVideos[0];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#FCFBF9]">
          {/* Desktop wide natural banner */}
          <div className="hidden md:block relative min-h-[430px] lg:min-h-[470px]">
            <img
              src="/images/hero-banner.jpg"
              alt="Ümid Yeri uşaq sığınacağı"
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="relative z-10 flex min-h-[430px] lg:min-h-[470px] max-w-xl flex-col justify-center px-8 py-12 lg:px-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C63337]/20 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#C63337]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C63337]" />
                {tr(
                  lang,
                  '1997-ci ildən uşaqların yanında',
                  'Protecting children since 1997',
                  'Рядом с детьми с 1997 года'
                )}
              </span>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 lg:text-[44px] lg:leading-[1.13]">
                <span className="block">{t.heroTitleLine1}</span>
                <span className="block">{t.heroTitleLine2}</span>
                <span className="block">
                  {t.heroTitleLine3Pre}
                  <span className="relative inline-block text-[#C63337]">
                    {t.heroTitleBrand}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 210 12"
                      className="mt-0.5 h-2.5 w-full text-[#C63337]/75"
                      fill="none"
                    >
                      <path
                        d="M3 8.5C58 2.5 148 2.5 207 7.5"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  {t.heroTitleLine3Post}
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600 lg:text-[15px]">
                {t.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C63337] px-6 py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#A8262A] transition-colors"
                >
                  <span>{t.readMore}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDonate}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/95 px-5 py-3 text-xs font-semibold text-zinc-800 hover:border-[#C63337] hover:text-[#C63337] transition-colors"
                >
                  <Heart className="h-3.5 w-3.5 text-[#C63337]" />
                  <span>{t.donateBtn}</span>
                </button>
              </div>
            </div>

            {/* Warm handwritten callout bottom-right (from foto.jpg) */}
            <div className="pointer-events-none absolute bottom-5 right-7 z-10 rounded-xl bg-zinc-950/35 px-4 py-2 backdrop-blur-[2px]">
              <p className="font-hand text-2xl font-bold tracking-wide text-white drop-shadow-sm lg:text-3xl">
                {t.togetherStronger} ♡
              </p>
            </div>
          </div>

          {/* Mobile responsive hero */}
          <div className="md:hidden">
            <div className="px-5 pt-6 pb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF2F2] px-2.5 py-1 text-[11px] font-semibold text-[#C63337]">
                {tr(
                  lang,
                  '1997-ci ildən uşaqların yanında',
                  'Protecting children since 1997',
                  'Рядом с детьми с 1997 года'
                )}
              </span>
              <p className="mt-3 text-2xl font-extrabold leading-tight text-zinc-900 sm:text-3xl" aria-hidden="true">
                {t.heroTitleLine1} {t.heroTitleLine2}{' '}
                <span>
                  {t.heroTitleLine3Pre}
                  <span className="text-[#C63337]">{t.heroTitleBrand}</span>
                  {t.heroTitleLine3Post}
                </span>
              </p>
              <p className="mt-2.5 text-sm text-zinc-600">{t.heroSubtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C63337] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <span>{t.readMore}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDonate}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800"
                >
                  <Heart className="h-3.5 w-3.5 text-[#C63337]" />
                  <span>{t.donateBtn}</span>
                </button>
              </div>
            </div>
            <div className="relative h-60 w-full">
              <img
                src="/images/hero-portrait.jpg"
                alt="Ümid Yeri"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute bottom-3 right-3 rounded-lg bg-zinc-950/45 px-3 py-1 backdrop-blur-xs">
                <span className="font-hand text-xl font-bold text-white">
                  {t.togetherStronger} ♡
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. THREE QUICK ACTION CARDS (Exact harmony with foto.jpg) */}
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {/* Card 1: Supported Children & Instant Donate */}
          <button
            type="button"
            onClick={onOpenDonate}
            className="group flex items-center justify-between rounded-xl bg-[#C63337] px-6 py-4 text-left text-white shadow-sm hover:bg-[#B22B2F] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Heart className="h-6 w-6 fill-white text-white" />
              </div>
              <div>
                <div className="text-xs font-medium text-white/90">{t.supportedChildrenCard}</div>
                <div className="text-2xl font-extrabold tracking-tight">
                  {data.stats.supportedTotal}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold group-hover:bg-white group-hover:text-[#C63337] transition-colors">
              {t.donateBtn} →
            </span>
          </button>

          {/* Card 2: Charity Online Shop (Soft Rose surface from foto.jpg) */}
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="group flex items-center justify-between rounded-xl border border-[#F1D4D5] bg-[#FAE8E8] px-6 py-4 text-left text-zinc-900 hover:bg-[#F6DCDC] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#C63337] shadow-subtle">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-bold text-zinc-900">{t.onlineShopCard}</div>
                <div className="text-xs text-zinc-600">{t.onlineShopSub}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#C63337] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Card 3: Become a Friend of Umid Yeri */}
          <button
            type="button"
            onClick={() => navigate('support', 'friend-card')}
            className="group flex items-center justify-between rounded-xl bg-[#B53438] px-6 py-4 text-left text-white shadow-sm hover:bg-[#9E2A2E] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-base font-bold">{t.friendCardTitle}</div>
                <div className="text-xs text-white/85">{t.friendCardSub}</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-white/90 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3. FOUR IMPACT METRICS STRIP (foto.jpg) */}
        <div className="mt-5 rounded-2xl border border-zinc-200/90 bg-white py-5 px-4 shadow-subtle">
          <div className="grid grid-cols-2 gap-y-5 divide-zinc-200 md:grid-cols-4 md:divide-x">
            <div className="flex items-center justify-center gap-3.5 px-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-zinc-900">
                  {data.stats.rehabilitatedCount}
                </div>
                <div className="text-xs text-zinc-500">{t.statSupported}</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 px-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
                <HomeIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-zinc-900">
                  {data.stats.yearsExperience}
                </div>
                <div className="text-xs text-zinc-500">{t.statYears}</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 px-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
                <Handshake className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-zinc-900">
                  {data.stats.partnersCount}
                </div>
                <div className="text-xs text-zinc-500">{t.statPartners}</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 px-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
                <Star className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-zinc-900">
                  {data.stats.projectsCount}
                </div>
                <div className="text-xs text-zinc-500">{t.statProjects}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE 3-COLUMN CORE SECTION: Fəaliyyətimiz | Sərbəst Rubrikalar | Uşağın İnkişaf Yolu */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column (3/12): Fəaliyyətimiz */}
          <div className="lg:col-span-3 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-subtle">
            <div>
              <h2 className="text-xl font-bold text-[#C63337]">{t.navActivities}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                {tr(
                  lang,
                  'Uşaqların sosial müdafiəsindən müstəqil həyata hazırlığa qədər 8 əsas istiqamətdə kompleks qayğı.',
                  'Comprehensive care across 8 core pillars—from emergency child protection to independent living.',
                  'Комплексная забота по 8 основным направлениям — от защиты прав до самостоятельной жизни.'
                )}
              </p>

              <div className="relative mt-4 overflow-hidden rounded-xl">
                <img
                  src="/images/friends-courtyard.jpg"
                  alt="Fəaliyyətimiz"
                  className="h-48 w-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={() => navigate('activities')}
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#C63337] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#A8262A]"
                >
                  <span>{t.details}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <ul className="mt-4 space-y-1.5">
                {data.activities.slice(0, 4).map((act) => (
                  <li key={act.id}>
                    <button
                      type="button"
                      onClick={() => navigate('activities', act.id)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-left text-xs text-zinc-700 hover:bg-zinc-50 hover:text-[#C63337]"
                    >
                      <span className="truncate">• {act.title[lang]}</span>
                      <ArrowRight className="h-3 w-3 shrink-0 opacity-50" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => navigate('activities')}
              className="mt-3 text-left text-xs font-semibold text-[#C63337] hover:underline"
            >
              {tr(lang, 'Bütün 8 istiqamətə bax →', 'Explore all 8 directions →', 'Все 8 направлений →')}
            </button>
          </div>

          {/* Center Column (5/12): Sərbəst Rubrikalar (All 7 rubrics from foto.jpg & PDF p.5) */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-[#F8F8FA] p-5 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-900">{t.navRubrics}</h2>
                <button
                  type="button"
                  onClick={() => navigate('rubrics')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 hover:text-[#C63337]"
                >
                  <span>{t.more}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {tr(
                  lang,
                  'Mütəxəssis rəyləri, ana ürəyi ilə yazılar, uşaqların səsi və gerçək talelər',
                  'Specialist insights, founder reflections, children’s voices, and real life stories',
                  'Мнения специалистов, слово матери, голоса детей и реальные судьбы'
                )}
              </p>

              {/* Top row of 4 + Bottom row of 3 matching foto.jpg */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {data.freeRubrics.slice(0, 4).map((rub) => (
                  <button
                    key={rub.id}
                    type="button"
                    onClick={() => setReadingRubric(rub)}
                    className="group flex flex-col items-center rounded-xl border border-zinc-200/80 bg-white p-3.5 text-center shadow-2xs hover:border-[#C63337]/40 hover:shadow-card transition-all"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCF2F2] group-hover:scale-105 transition-transform">
                      {rubricIconMap[rub.icon] || (
                        <HeartHandshake className="h-5 w-5 text-[#C63337]" />
                      )}
                    </div>
                    <span className="mt-2.5 text-xs font-semibold leading-snug text-zinc-800 group-hover:text-[#C63337]">
                      {rub.title[lang]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {data.freeRubrics.slice(4, 7).map((rub) => (
                  <button
                    key={rub.id}
                    type="button"
                    onClick={() => setReadingRubric(rub)}
                    className="group flex flex-col items-center rounded-xl border border-zinc-200/80 bg-white p-3.5 text-center shadow-2xs hover:border-[#C63337]/40 hover:shadow-card transition-all"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-50 group-hover:bg-[#FCF2F2] transition-colors">
                      {rubricIconMap[rub.icon] || <Star className="h-5 w-5 text-amber-500" />}
                    </div>
                    <span className="mt-2.5 text-xs font-semibold leading-snug text-zinc-800 group-hover:text-[#C63337]">
                      {rub.title[lang]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-zinc-200/70 bg-white px-4 py-2.5 text-[11px] text-zinc-600 flex items-center justify-between">
              <span>
                {tr(
                  lang,
                  'Oxumaq üçün istənilən rubrikanın üzərinə klikləyin',
                  'Click any column above to read the full essay',
                  'Нажмите на любую рубрику для чтения материала'
                )}
              </span>
              <span className="font-semibold text-[#C63337]">
                {tr(lang, '7 müəllif rubrikası', '7 Columns', '7 рубрик')}
              </span>
            </div>
          </div>

          {/* Right Column (4/12): Uşağın İnkişaf Yolu (6-step model + minimal line illustration from foto.jpg) */}
          <div className="lg:col-span-4 rounded-2xl border border-[#F0DCDC] bg-[#FDF8F8] p-5 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#C63337]">{t.pathwayTitle}</h2>
                  <p className="text-xs font-medium text-zinc-600">{t.pathwaySubtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('pathway')}
                  className="text-xs font-semibold text-[#C63337] hover:underline shrink-0"
                >
                  {t.details} →
                </button>
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                {/* 6 Connected Vertical Steps */}
                <ol className="relative space-y-2.5 flex-1">
                  {data.developmentPath.map((st, idx) => {
                    const isSelected = activeStage === st.step;
                    return (
                      <li key={st.step} className="relative">
                        {idx < data.developmentPath.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[9px] top-5 h-5 w-[2px] bg-[#C63337]/30"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveStage(isSelected ? null : st.step)}
                          className="group flex w-full items-start gap-2.5 text-left"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors ${
                              isSelected
                                ? 'border-[#C63337] bg-[#C63337] text-white'
                                : 'border-[#C63337] bg-white text-[#C63337] group-hover:bg-[#C63337] group-hover:text-white'
                            }`}
                          >
                            {st.step}
                          </span>
                          <span
                            className={`text-xs font-medium leading-snug transition-colors ${
                              isSelected
                                ? 'font-bold text-[#C63337]'
                                : 'text-zinc-800 group-hover:text-[#C63337]'
                            }`}
                          >
                            {st.shortTitle[lang]}
                          </span>
                        </button>
                        {isSelected && (
                          <div className="ml-7 mt-1.5 rounded-lg border border-[#F0DCDC] bg-white p-2.5 text-[11px] leading-relaxed text-zinc-600">
                            {st.description[lang]}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>

                {/* Clean Custom Minimal Line-Art SVG of Child Reaching Star (honoring foto.jpg) */}
                <svg
                  viewBox="0 0 120 175"
                  className="hidden sm:block h-40 w-24 shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Star */}
                  <path
                    d="M92 14L95.5 23.5L105.5 24L97.5 30L100.5 39.5L92 34L83.5 39.5L86.5 30L78.5 24L88.5 23.5L92 14Z"
                    fill="#C63337"
                  />
                  <circle cx="74" cy="16" r="2" fill="#C63337" opacity="0.55" />
                  <circle cx="108" cy="38" r="1.8" fill="#C63337" opacity="0.55" />
                  {/* Dotted sparkle path */}
                  <path
                    d="M74 60 Q83 45 89 36"
                    stroke="#C63337"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    strokeLinecap="round"
                  />
                  {/* Minimalist line-art child */}
                  <circle cx="52" cy="74" r="12" stroke="#3F3F46" strokeWidth="2.2" />
                  <path
                    d="M45 70 C47 65, 56 65, 59 70"
                    stroke="#3F3F46"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M49 77 Q52 80 55 77"
                    stroke="#3F3F46"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Torso / T-shirt */}
                  <path
                    d="M41 88 L62 88 L65 124 L38 124 Z"
                    stroke="#3F3F46"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    fill="#FFFFFF"
                  />
                  {/* Reaching right arm toward star */}
                  <path
                    d="M61 91 L76 64"
                    stroke="#3F3F46"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* Left arm */}
                  <path
                    d="M41 92 L28 112"
                    stroke="#3F3F46"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* Legs */}
                  <path
                    d="M45 124 L42 158 M58 124 L62 158"
                    stroke="#3F3F46"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('pathway')}
              className="mt-4 w-full rounded-xl border border-[#C63337]/25 bg-white py-2 text-center text-xs font-semibold text-[#C63337] hover:bg-[#C63337] hover:text-white transition-colors"
            >
              {tr(
                lang,
                '6 mərhələli sosial iş modelini ətraflı araşdır →',
                'Explore our 6-stage care model →',
                'Подробнее о 6-этапной модели заботы →'
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 5. FOUR-COLUMN EDITORIAL ROW (Son Xəbərlər | Layihələrimiz | Media | Abunəlik & Sosial - foto.jpg) */}
      <section className="border-y border-zinc-200/80 bg-[#F6F6F8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Col 1: Son Xəbərlər */}
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-subtle">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-bold text-zinc-900">{t.latestNews}</h3>
                  <button
                    type="button"
                    onClick={() => navigate('media', 'news')}
                    className="text-xs font-semibold text-zinc-500 hover:text-[#C63337]"
                  >
                    {t.more} →
                  </button>
                </div>
                {featuredNews && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setReadingNews(featuredNews)}
                    onKeyDown={(e) => e.key === 'Enter' && setReadingNews(featuredNews)}
                    className="group"
                  >
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={featuredNews.image}
                        alt={featuredNews.title[lang]}
                        className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{featuredNews.date}</span>
                    </div>
                    <h4 className="mt-1 line-clamp-2 text-sm font-bold text-zinc-900 group-hover:text-[#C63337]">
                      {featuredNews.title[lang]}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                      {featuredNews.excerpt[lang]}
                    </p>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => featuredNews && setReadingNews(featuredNews)}
                className="mt-4 text-left text-xs font-semibold text-[#C63337] hover:underline"
              >
                {t.readMore} →
              </button>
            </div>

            {/* Col 2: Layihələrimiz */}
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-subtle">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-bold text-zinc-900">{t.navProjects}</h3>
                  <button
                    type="button"
                    onClick={() => navigate('projects')}
                    className="text-xs font-semibold text-zinc-500 hover:text-[#C63337]"
                  >
                    {t.more} →
                  </button>
                </div>
                {featuredProject && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate('projects')}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('projects')}
                    className="group"
                  >
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={featuredProject.image}
                        alt={featuredProject.title[lang]}
                        className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{featuredProject.date}</span>
                    </div>
                    <h4 className="mt-1 line-clamp-2 text-sm font-bold text-zinc-900 group-hover:text-[#C63337]">
                      {featuredProject.title[lang]}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                      {featuredProject.summary[lang]}
                    </p>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="mt-4 text-left text-xs font-semibold text-[#C63337] hover:underline"
              >
                {tr(
                  lang,
                  'Ümid Media & Məzunlar layihələri →',
                  'Umid Media & Alumni initiatives →',
                  'Проекты Умид Медиа и Выпускники →'
                )}
              </button>
            </div>

            {/* Col 3: Media (Video Presentation) */}
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-subtle">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-bold text-zinc-900">{t.navMedia}</h3>
                  <button
                    type="button"
                    onClick={() => navigate('media', 'videos')}
                    className="text-xs font-semibold text-zinc-500 hover:text-[#C63337]"
                  >
                    {t.more} →
                  </button>
                </div>
                {featuredVideo && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setPlayingVideo(featuredVideo)}
                    onKeyDown={(e) => e.key === 'Enter' && setPlayingVideo(featuredVideo)}
                    className="group"
                  >
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={featuredVideo.thumbnail}
                        alt={featuredVideo.title[lang]}
                        className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/30 group-hover:bg-zinc-950/40 transition-colors">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#C63337] shadow-md group-hover:scale-110 transition-transform">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                      <span className="absolute bottom-2 right-2 rounded bg-zinc-950/75 px-1.5 py-0.5 font-mono text-[10px] text-white">
                        {featuredVideo.duration}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <span>Video təqdimat • {featuredVideo.date}</span>
                    </div>
                    <h4 className="mt-1 line-clamp-2 text-sm font-bold text-zinc-900 group-hover:text-[#C63337]">
                      {featuredVideo.title[lang]}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                      {featuredVideo.summary[lang]}
                    </p>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('media', 'photos')}
                className="mt-4 text-left text-xs font-semibold text-[#C63337] hover:underline"
              >
                {tr(lang, 'Fotoqalereya və mətbuat →', 'Photo gallery & press →', 'Фотогалерея и пресса →')}
              </button>
            </div>

            {/* Col 4: Crimson Newsletter & Social Card (Exact bottom-right card of foto.jpg) */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#B83236] p-6 text-white shadow-card">
              <div>
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-3 text-center text-base font-bold leading-snug">
                  {t.newsletterTitle}
                </h3>
                <p className="mt-1.5 text-center text-xs text-white/80">
                  {tr(
                    lang,
                    'Aylıq şəffaflıq hesabatları, tədbirlər və yeni layihələr barədə məlumat alın.',
                    'Receive monthly transparency updates, events, and child impact stories.',
                    'Получайте ежемесячные отчёты прозрачности и новости о проектах.'
                  )}
                </p>

                {subDone ? (
                  <div className="mt-4 rounded-xl bg-white/15 p-3 text-center text-xs font-medium text-white">
                    ✓ {t.subscribedSuccess}
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-4 flex gap-1.5">
                    <input
                      type="email"
                      required
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      placeholder={t.newsletterPlaceholder}
                      className="min-w-0 flex-1 rounded-lg bg-white px-3 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Abunə ol"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-6 border-t border-white/20 pt-4 text-center">
                <p className="text-xs font-medium text-white/90">{t.followSocial}</p>
                <div className="mt-3 flex items-center justify-center gap-2.5">
                  {[
                    { label: 'FB', href: 'https://www.facebook.com/umudyerimiz/' },
                    { label: 'IG', href: 'https://www.instagram.com/umid_yeri_usaqlar_evi/' },
                    { label: 'YT', href: 'https://www.youtube.com' },
                    { label: 'TT', href: 'https://www.tiktok.com' },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#B83236] hover:bg-zinc-100 transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HANDMADE CHARITY SHOP PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
              {t.onlineShopCard}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-zinc-900">{t.shopPreviewTitle}</h2>
            <p className="mt-1 max-w-2xl text-sm text-zinc-600">{t.shopPreviewDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C63337] hover:underline shrink-0"
          >
            <span>{tr(lang, 'Mağazaya keç', 'Visit Store', 'Перейти в магазин')}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.slice(0, 4).map((prod) => {
            const isJustAdded = addedId === prod.id;
            return (
              <div
                key={prod.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-subtle hover:shadow-card transition-all"
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl bg-zinc-100">
                    <img
                      src={prod.image}
                      alt={prod.title[lang]}
                      className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-zinc-700">
                      {prod.category}
                    </span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-sm font-bold text-zinc-900">
                    {prod.title[lang]}
                  </h3>
                  <p className="mt-1 text-[11px] text-zinc-500">{prod.maker}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                  <span className="text-base font-extrabold text-zinc-900">{prod.price} ₼</span>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(prod);
                      setAddedId(prod.id);
                      setTimeout(() => setAddedId(null), 1200);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isJustAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#FCF2F2] text-[#C63337] hover:bg-[#C63337] hover:text-white'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{t.addedToCart}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>{t.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. TRANSPARENCY & MONTHLY/ANNUAL PDF REPORTS STRIP */}
      <section className="border-t border-zinc-200/80 bg-[#FAF9F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF2F2] px-3 py-1 text-xs font-semibold text-[#C63337]">
                <FileText className="h-3.5 w-3.5" />
                <span>{t.transparencyBadge}</span>
              </span>
              <h2 className="mt-3 text-2xl font-bold text-zinc-900">{t.transparencyTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{t.transparencyDesc}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
                  <div className="text-[11px] text-zinc-500">
                    {tr(lang, 'Onlayn ianə reyestri', 'Online Donation Ledger', 'Реестр пожертвований')}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-[#C63337]">
                    {data.transparencySummary.onlineDonationsTotal} ₼
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {data.transparencySummary.onlineDonationsCount}{' '}
                    {tr(lang, 'təsdiqlənmiş əməliyyat', 'verified gifts', 'подтверждённых операций')}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
                  <div className="text-[11px] text-zinc-500">
                    {tr(lang, 'Xeyriyyə mağazası uçotu', 'Charity Shop Ledger', 'Учёт онлайн-магазина')}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-zinc-900">
                    {data.transparencySummary.shopSalesTotal} ₼
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {data.transparencySummary.shopOrdersCount}{' '}
                    {tr(lang, 'tamamlanmış sifariş', 'completed orders', 'завершённых заказов')}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {data.reports.slice(0, 3).map((rep) => (
                <div
                  key={rep.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center hover:border-[#C63337]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                          rep.type === 'monthly'
                            ? 'bg-[#FCF2F2] text-[#C63337]'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {rep.type === 'monthly' ? 'Aylıq Hesabat' : 'İllik Hesabat'}
                      </span>
                      <span className="text-xs text-zinc-400">{rep.pages}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-zinc-900">{rep.title[lang]}</h3>
                    <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">{rep.summary[lang]}</p>
                  </div>
                  <a
                    href={rep.fileUrl}
                    download
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-[#C63337] hover:bg-[#FCF2F2] hover:text-[#C63337] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.downloadPdf}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PARTNERS STRIP */}
      <section className="border-t border-zinc-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-zinc-900">{t.navPartners}</h2>
            <button
              type="button"
              onClick={() => navigate('partners')}
              className="text-xs font-semibold text-[#C63337] hover:underline"
            >
              {tr(lang, 'Bütün tərəfdaşlar →', 'All partners →', 'Все партнёры →')}
            </button>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {data.partners.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigate('partners')}
                title={p.name}
                className="flex h-16 flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50/60 px-2 text-center hover:border-[#C63337]/40 hover:bg-white transition-colors"
              >
                <span className="text-xs font-extrabold tracking-tight text-zinc-800">
                  {p.shortCode}
                </span>
                <span className="mt-0.5 line-clamp-1 text-[10px] text-zinc-500">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RUBRIC READER MODAL */}
      {readingRubric && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs">
          <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-elevated sm:p-8">
            <button
              type="button"
              onClick={() => setReadingRubric(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="inline-block rounded-full bg-[#FCF2F2] px-3 py-1 text-xs font-semibold text-[#C63337]">
              {readingRubric.title[lang]} • {readingRubric.readTime}
            </span>
            <h3 className="mt-3 text-xl font-bold text-zinc-900 sm:text-2xl">
              {readingRubric.subtitle[lang]}
            </h3>
            <p className="mt-1 text-xs font-medium text-zinc-500">{readingRubric.author}</p>
            <div className="mt-5 space-y-4 border-t border-zinc-100 pt-5 text-sm leading-relaxed text-zinc-700 whitespace-pre-line">
              {readingRubric.content[lang]}
            </div>
          </div>
        </div>
      )}

      {/* NEWS READER MODAL */}
      {readingNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs">
          <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-elevated sm:p-8">
            <button
              type="button"
              onClick={() => setReadingNews(null)}
              className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-zinc-600 hover:bg-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={readingNews.image}
              alt={readingNews.title[lang]}
              className="h-60 w-full rounded-xl object-cover"
            />
            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
              <span className="rounded bg-[#FCF2F2] px-2 py-0.5 font-semibold text-[#C63337]">
                {readingNews.category}
              </span>
              <span>{readingNews.date}</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-zinc-900">{readingNews.title[lang]}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">{readingNews.body[lang]}</p>
          </div>
        </div>
      )}

      {/* DOCUMENTARY VIDEO PRESENTATION MODAL */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-zinc-900 text-white shadow-elevated">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
              <h4 className="text-sm font-bold">{playingVideo.title[lang]}</h4>
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-zinc-950">
              <img
                src={playingVideo.thumbnail}
                alt={playingVideo.title[lang]}
                className="h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="rounded-full bg-[#C63337] px-3 py-1 text-xs font-bold">
                  “Ümid Media” Video Arxivi • {playingVideo.duration}
                </span>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-200">
                  {playingVideo.summary[lang]}
                </p>
                <p className="mt-4 text-xs text-zinc-400">
                  Rəsmi YouTube və sosial media kanallarımızda tam HD formatda yayımlanır.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
