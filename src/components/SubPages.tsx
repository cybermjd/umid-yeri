import React, { useState } from 'react';
import {
  Download,
  FileText,
  CheckCircle2,
  Calendar,
  Play,
  ShoppingBag,
  Check,
  Heart,
  Users,
  Handshake,
  Phone,
  Mail,
  MapPin,
  Clock,
  Radio,
  GraduationCap,
  ShieldCheck,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { BootstrapData, Lang, PageRoute, ProductItem } from '../types';
import { uiText } from '../i18n/translations';
import { tr } from '../i18n/tr';

interface SharedPageProps {
  lang: Lang;
  data: BootstrapData;
  subTarget?: string;
  navigate: (r: PageRoute, sub?: string) => void;
  onOpenDonate: () => void;
  onAddToCart: (p: ProductItem) => void;
  onRefreshData: () => void;
}

/* 1. HAQQIMIZDA (ABOUT US) */
export const AboutPage: React.FC<SharedPageProps> = ({ lang, data, onOpenDonate }) => {
  const t = uiText[lang];
  const charterReport = data.reports.find((r) => r.type === 'legal') || data.reports[0];

  const timeline = [
    {
      year: '1997',
      title: tr(
        lang,
        'Təşkilatın təsis edilməsi və ilk sığınacaq',
        'Foundation & First Shelter Home',
        'Основание организации и первый приют'
      ),
      desc: tr(
        lang,
        'Nigar Mənsimova tərəfindən Bakıda küçə həyatına və baxımsızlığa məruz qalmış uşaqların müdafiəsi məqsədilə “Ümid Yeri” Xeyriyyə Cəmiyyəti İctimai Birliyi yaradıldı.',
        'Founded in Baku by Nigar Mansimova to provide immediate sanctuary and social protection for street-connected and vulnerable children.',
        'Создано в Баку Нигяр Мансимовой для защиты и реабилитации детей, оказавшихся на улице и без попечения родителей.'
      ),
    },
    {
      year: '2001–2012',
      title: tr(
        lang,
        'Beynəlxalq və korporativ sosial reabilitasiya proqramları',
        'International & Corporate Rehabilitation Partnerships',
        'Международные программы социальной реабилитации'
      ),
      desc: tr(
        lang,
        'UNICEF, Azercell və dövlət qurumları ilə tərəfdaşlıq çərçivəsində yüzlərlə uşağın sənədləşdirilməsi, tibbi müayinəsi və ailəsinə reinteqrasiyası həyata keçirildi.',
        'In partnership with UNICEF, Azercell, and public agencies, hundreds of children received civil identity documents, medical care, and family reunification.',
        'В партнёрстве с ЮНИСЕФ, Azercell и госструктурами сотни детей получили документы, медицинскую помощь и вернулись в семьи.'
      ),
    },
    {
      year: '2019',
      title: tr(
        lang,
        'Binə qəsəbəsində müasir sığınacaq kompleksinin açılışı',
        'Opening of Modern Shelter Complex in Bina',
        'Открытие нового современного комплекса в посёлке Бина'
      ),
      desc: tr(
        lang,
        'Heydər Əliyev Fondunun təşəbbüsü ilə Xəzər rayonunun Binə qəsəbəsində 53 yerlik ikimərtəbəli yeni bina — yataq otaqları, siniflər, emalatxanalar və yeməkxana istifadəyə verildi.',
        'Constructed at the initiative of the Heydar Aliyev Foundation, our new 53-bed two-story campus opened in Bina with classrooms, craft studios, and green gardens.',
        'По инициативе Фонда Гейдара Алиева в посёлке Бина открыто новое двухэтажное здание на 53 места с классами и мастерскими.'
      ),
    },
    {
      year: '2025–2026',
      title: tr(
        lang,
        'Rəqəmsal şəffaflıq, psixoloji reabilitasiya və “Ümid Məzunları”',
        'Digital Transparency, Trauma Care & Umid Alumni',
        'Цифровая прозрачность и программа «Выпускники Умид»'
      ),
      desc: tr(
        lang,
        'Psixoloji mərkəzlərlə yeni əməkdaşlıq memorandumları, onlayn xeyriyyə mağazası, aylıq ictimai hesabatlılıq və məzun gənclərin məşğulluq proqramı genişləndirildi.',
        'Expanded clinical psychology partnerships, online charity shop, monthly open financial reports, and youth career mentorship.',
        'Расширены психологические программы, запущен благотворительный онлайн-магазин, ежемесячная отчётность и сопровождение выпускников.'
      ),
    },
  ];

  const team = [
    {
      name: tr(lang, 'Mənsimova Nigar Arzuman qızı', 'Nigar Mansimova', 'Мансимова Нигяр Арзуман гызы'),
      role: tr(
        lang,
        'Təsisçi və İdarə Heyətinin Sədri',
        'Founder & Chairperson of the Board',
        'Учредитель и Председатель Правления'
      ),
      note: tr(
        lang,
        '1997-ci ildən “Ümid Yeri”nin rəhbəri, uşaq hüquqlarının müdafiəsi üzrə ictimai xadim',
        'Leading Umid Yeri since 1997; child rights advocate',
        'Руководитель «Умид Йери» с 1997 года, правозащитник в сфере детства'
      ),
    },
    {
      name: tr(lang, 'Fəridə Nəcəfzadə', 'Farida Najafzadeh', 'Фарида Наджафзаде'),
      role: tr(
        lang,
        'Sədr müavini — Sosial proqramlar üzrə rəhbər',
        'Vice Chairperson — Head of Social Programs',
        'Заместитель председателя — руководитель социальных программ'
      ),
      note: tr(
        lang,
        'Ailələrlə iş, sosial qiymətləndirmə və reinteqrasiya istiqaməti',
        'Family outreach, social assessment, and reintegration',
        'Работа с семьями, социальная оценка и реинтеграция'
      ),
    },
    {
      name: tr(lang, 'İlahə Quliyeva', 'Ilaha Guliyeva', 'Илаха Гулиева'),
      role: tr(lang, 'Baş uşaq psixoloqu', 'Lead Child Psychologist', 'Главный детский психолог'),
      note: tr(
        lang,
        'Fərdi travma-reabilitasiya, art-terapiya və davranış korreksiyası',
        'Individual trauma therapy, art therapy, and emotional recovery',
        'Индивидуальная реабилитация, арт-терапия и коррекционная помощь'
      ),
    },
    {
      name: tr(lang, 'Rəşad Məmmədov', 'Rashad Mammadov', 'Рашад Мамедов'),
      role: tr(
        lang,
        'Tədris və yaradıcılıq proqramları koordinatoru',
        'Education & Creative Studios Coordinator',
        'Координатор образовательных и творческих программ'
      ),
      note: tr(
        lang,
        'Məktəbə hazırlıq, İT sinfi, sənətkarlıq emalatxanaları və məzun mentorluğu',
        'Catch-up schooling, computer lab, craft studios, and alumni mentoring',
        'Школьная подготовка, ИТ-класс, ремесленные мастерские и наставничество'
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      {/* Intro */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            {t.navAbout} • 1997–2026
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            “Ümid Yeri” — {t.slogan}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {tr(
              lang,
              '“Ümid Yeri” Xeyriyyə Cəmiyyəti İctimai Birliyi 1997-ci ildən Azərbaycanda valideyn himayəsindən məhrum olmuş, küçə həyatının təhlükələri ilə üzləşmiş və sosial müdafiəyə ehtiyacı olan uşaqlara sığınacaq, psixoloji-sosial reabilitasiya, təhsil və ailəyə qayıdış dəstəyi göstərən ixtisaslaşmış qeyri-hökumət təşkilatıdır.',
              'Founded in 1997 in Baku, “Umid Yeri” Charitable Society Public Union is a specialized child-protection NGO providing safe residential care, psychological rehabilitation, education, and family reintegration for vulnerable children across Azerbaijan.',
              'Общественное объединение «Благотворительное общество Умид Йери» с 1997 года оказывает комплексную помощь детям, оставшимся без попечения родителей: безопасный приют, реабилитацию, образование и возвращение в семью.'
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenDonate}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C63337] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>{tr(lang, 'Missiyamıza dəstək ol', 'Support Our Mission', 'Поддержать миссию')}</span>
            </button>
            <a
              href={charterReport.fileUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 hover:border-[#C63337]"
            >
              <Download className="h-3.5 w-3.5 text-[#C63337]" />
              <span>
                {tr(
                  lang,
                  'Hüquqi məlumat və Nizamnamə (PDF)',
                  'Legal Charter Summary (PDF)',
                  'Устав и реквизиты (PDF)'
                )}
              </span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/shelter-workshop.jpg"
            alt="Ümid Yeri Binə sığınacağı"
            className="h-72 w-full rounded-2xl object-cover shadow-card"
          />
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
          <h2 className="text-base font-bold text-[#C63337]">
            {tr(lang, 'Missiya və məqsədlərimiz', 'Mission & Goals', 'Миссия и цели')}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
            {tr(
              lang,
              'Çətin həyat şəraitində olan hər bir uşağı təhlükəsiz mühitlə təmin etmək, onun hüquqlarını bərpa etmək, keyfiyyətli təhsilə cəlb etmək və sağlam ailə və ya müstəqil cəmiyyət həyatına hazırlamaq.',
              'Ensure every vulnerable child finds immediate safety, restored legal rights, quality schooling, and a clear path back to family or independent adulthood.',
              'Обеспечить каждому ребёнку в беде безопасность, восстановление прав, качественное образование и подготовку к семейной или самостоятельной жизни.'
            )}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
          <h2 className="text-base font-bold text-zinc-900">
            {tr(lang, 'Fəaliyyət prinsiplərimiz', 'Core Principles & Values', 'Принципы и ценности')}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
            {tr(
              lang,
              'Uşağın üstün mənafeyi, məxfilik və ləyaqətə hörmət, ayrı-seçkiliyə yol verilməməsi, peşəkar multidissiplinar yanaşma və donorlar qarşısında tam maliyyə şəffaflığı.',
              'Best interests of the child, dignity and privacy, non-discrimination, multidisciplinary care, and full financial accountability to the public.',
              'Наилучшие интересы ребёнка, уважение достоинства, профессионализм специалистов и полная финансовая прозрачность перед обществом.'
            )}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
          <h2 className="text-base font-bold text-zinc-900">
            {tr(lang, 'İnfrastruktur (Binə kompleksi)', 'Bina Campus Infrastructure', 'Инфраструктура (комплекс в Бина)')}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
            {tr(
              lang,
              'İkimərtəbəli 53 yerlik müasir sığınacaq binası: rahat yataq otaqları, tədris və kompüter sinifləri, xalçaçılıq və keramika emalatxanaları, tibb-psixoloq otağı, yeməkxana və yaşıl həyətyanı sahə.',
              'Modern two-story 53-bed shelter featuring homelike bedrooms, classrooms, computer lab, carpet-weaving & pottery studios, dining hall, and landscaped gardens.',
              'Двухэтажный комплекс на 53 места: уютные спальни, учебные и компьютерные классы, мастерские ковроткачества и керамики, столовая и сад.'
            )}
          </p>
        </div>
      </div>

      {/* History Timeline */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900">Yaranma tarixi və inkişaf yolu</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-subtle"
            >
              <span className="inline-block rounded-lg bg-[#FCF2F2] px-2.5 py-1 text-xs font-extrabold text-[#C63337]">
                {item.year}
              </span>
              <h3 className="mt-3 text-sm font-bold text-zinc-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership & Team + Legal Info */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-xl font-bold text-zinc-900">Rəhbərlik və mütəxəssis komandası</h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {team.map((m) => (
              <div key={m.name} className="rounded-xl border border-zinc-200 bg-white p-4">
                <h3 className="text-sm font-bold text-zinc-900">{m.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-[#C63337]">{m.role}</p>
                <p className="mt-2 text-xs text-zinc-500">{m.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <h2 className="text-xl font-bold text-zinc-900">Hüquqi məlumatlar</h2>
          <dl className="mt-4 space-y-3 text-xs">
            <div className="flex justify-between border-b border-zinc-200 pb-2">
              <dt className="text-zinc-500">Tam hüquqi adı:</dt>
              <dd className="font-semibold text-zinc-900 text-right">
                “Ümid Yeri” Xeyriyyə Cəmiyyəti İB
              </dd>
            </div>
            <div className="flex justify-between border-b border-zinc-200 pb-2">
              <dt className="text-zinc-500">Təsis və qeydiyyat ili:</dt>
              <dd className="font-semibold text-zinc-900">1997-ci il, Bakı</dd>
            </div>
            <div className="flex justify-between border-b border-zinc-200 pb-2">
              <dt className="text-zinc-500">Təşkilati-hüquqi forma:</dt>
              <dd className="font-semibold text-zinc-900">Qeyri-hökumət təşkilatı (İB)</dd>
            </div>
            <div className="flex justify-between border-b border-zinc-200 pb-2">
              <dt className="text-zinc-500">Hüquqi ünvan:</dt>
              <dd className="font-semibold text-zinc-900 text-right">
                Bakı, Xəzər r., Binə qəs., AZ1045
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Rəsmi ianə kart hesabı:</dt>
              <dd className="font-mono font-bold text-[#C63337]">5103 0714 6880 0426</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

/* 2. FƏALİYYƏTİMİZ (8 PILLARS) */
export const ActivitiesPage: React.FC<SharedPageProps> = ({ lang, data, navigate }) => {
  const t = uiText[lang];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            8 Əsas İstiqamət
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.navActivities}</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Uşağın təcili sosial müdafiəsindən psixoloji bərpaya, təhsilə, yaradıcılığa və müstəqil
            həyata qədər vahid sosial xidmət sistemi.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('pathway')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FCF2F2] px-4 py-2.5 text-xs font-bold text-[#C63337] hover:bg-[#C63337] hover:text-white transition-colors shrink-0"
        >
          <span>{t.pathwayTitle} (6 mərhələ)</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {data.activities.map((act, index) => (
          <div
            key={act.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-subtle sm:flex-row"
          >
            <img
              src={act.image}
              alt={act.title[lang]}
              className="h-52 w-full object-cover sm:h-auto sm:w-48 shrink-0"
            />
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#C63337]">0{index + 1}</span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
                    {act.metric}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-zinc-900">{act.title[lang]}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{act.summary[lang]}</p>
                <p className="mt-2 border-t border-zinc-100 pt-2 text-xs leading-relaxed text-zinc-500">
                  {act.details[lang]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. XÜSUSİ BÖLMƏ: UŞAĞIN İNKİŞAF YOLU (6-STAGE MODEL) */
export const PathwayPage: React.FC<SharedPageProps> = ({ lang, data, onOpenDonate }) => {
  const t = uiText[lang];
  const [selected, setSelected] = useState(1);
  const current =
    data.developmentPath.find((s) => s.step === selected) || data.developmentPath[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
          Xüsusi Sosial İş Modeli
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.pathwayTitle}</h1>
        <p className="mt-2 text-sm text-zinc-600">
          “Ümid Yeri”ndə hər bir uşaqla aparılan sosial-psixoloji və pedaqoji iş təsadüfi deyil,
          beynəlxalq standartlara əsaslanan 6 ardıcıl mərhələ üzrə həyata keçirilir.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-2.5">
          {data.developmentPath.map((st) => {
            const active = st.step === selected;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setSelected(st.step)}
                className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#C63337] bg-[#FCF2F2] shadow-subtle'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                    active ? 'bg-[#C63337] text-white' : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {st.step}
                </span>
                <div>
                  <div className="text-sm font-bold text-zinc-900">{st.title[lang]}</div>
                  <div className="text-xs text-zinc-500">{st.duration[lang]}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#C63337] px-3 py-1 text-xs font-bold text-white">
                Mərhələ {current.step} / 6
              </span>
              <span className="text-xs font-semibold text-zinc-500">
                Müddət: {current.duration[lang]}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-zinc-900">{current.title[lang]}</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
              {current.description[lang]}
            </p>

            <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4">
              <div className="text-xs font-bold text-zinc-500 uppercase">
                Cəlb olunan mütəxəssislər
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">
                {current.specialist[lang]}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
            <span className="text-xs text-zinc-500">
              Hər uşağın bu yolu uğurla keçməsinə siz də töhfə verə bilərsiniz.
            </span>
            <button
              type="button"
              onClick={onOpenDonate}
              className="rounded-xl bg-[#C63337] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A]"
            >
              Uşağın inkişafına dəstək ol
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. LAYİHƏLƏRİMİZ + ÜMİD MEDİA & ÜMİD MƏZUNLARI */
export const ProjectsPage: React.FC<SharedPageProps> = ({ lang, data, subTarget, navigate }) => {
  const t = uiText[lang];
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'completed' | 'future'>(
    subTarget === 'future' ? 'future' : 'all'
  );
  const [radioPlaying, setRadioPlaying] = useState(false);

  const filtered = data.projects.filter((p) => (filter === 'all' ? true : p.status === filter));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            Sosial Təşəbbüslər
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.navProjects}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', t.allFilter],
              ['ongoing', t.ongoingFilter],
              ['completed', t.completedFilter],
              ['future', t.futureFilter],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                filter === key
                  ? 'bg-[#C63337] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-subtle"
          >
            <div>
              <div className="relative">
                <img
                  src={proj.image}
                  alt={proj.title[lang]}
                  className="h-48 w-full object-cover"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                    proj.status === 'future'
                      ? 'bg-zinc-900 text-white'
                      : proj.status === 'ongoing'
                      ? 'bg-[#C63337] text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {proj.badge ||
                    (proj.status === 'ongoing'
                      ? t.ongoingFilter
                      : proj.status === 'completed'
                      ? t.completedFilter
                      : 'Strateji Layihə')}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{proj.date}</span>
                  <span className="font-semibold text-zinc-700">Əhatə: {proj.beneficiaries}</span>
                </div>
                <h2 className="mt-2 text-base font-bold text-zinc-900">{proj.title[lang]}</h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{proj.summary[lang]}</p>
              </div>
            </div>
            <div className="border-t border-zinc-100 bg-zinc-50/70 px-5 py-3.5 text-xs text-zinc-700">
              <strong className="text-zinc-900">Nəticə: </strong>
              {proj.results[lang]}
            </div>
          </div>
        ))}
      </div>

      {/* Section 7 Special Highlight: Ümid Media & Ümid Məzunları */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF2F2] px-3 py-1 text-xs font-bold text-[#C63337]">
              <Radio className="h-3.5 w-3.5" />
              <span>Ümid Media • Uşaq Radiosu</span>
            </span>
            <button
              type="button"
              onClick={() => setRadioPlaying(!radioPlaying)}
              className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              {radioPlaying ? 'Yayımı dayandır' : 'Pilot buraxılışı dinlə'}
            </button>
          </div>
          <h3 className="mt-3 text-lg font-bold text-zinc-900">
            Uşaqların yaradıcılığı, müsahibələr və uşaq radiosu
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
            Sığınacaq sakinlərinin öz səsi ilə hazırlanan həftəlik podkastlar, nağıl saatları və
            dəvətli qonaqlarla səmimi söhbətlər üçün rəqəmsal media platforması.
          </p>
          {radioPlaying && (
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#C63337]/30 bg-white px-4 py-3 text-xs">
              <span className="font-semibold text-[#C63337]">
                ● Efirdə: “Mənim xəyallarımın şəhəri” — Uşaq Radiosu Buraxılış #01
              </span>
              <span className="font-mono text-zinc-400">02:14 / 12:00</span>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-200/80 px-3 py-1 text-xs font-bold text-zinc-800">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Ümid Məzunları Şəbəkəsi</span>
          </span>
          <h3 className="mt-3 text-lg font-bold text-zinc-900">
            Sığınacaqdan ayrılmış gənclərin sosial inteqrasiyası
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
            18 yaşdan sonra gənclərin təhsil, ilk iş yeri, hüquqi məsləhət və mentorluq dəstəyi ilə
            əhatə olunması. İşəgötürən şirkətləri məzunlarımıza təcrübə imkanı yaratmağa dəvət edirik.
          </p>
          <button
            type="button"
            onClick={() => navigate('support', 'partnership')}
            className="mt-4 text-xs font-bold text-[#C63337] hover:underline"
          >
            Məzunlar üçün mentor və ya tərəfdaş şirkət ol →
          </button>
        </div>
      </div>
    </div>
  );
};

/* 5. NƏTİCƏLƏRİMİZ VƏ ŞƏFFAFLIQ HESABATLARI */
export const ResultsPage: React.FC<SharedPageProps> = ({ lang, data }) => {
  const t = uiText[lang];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
          {t.transparencyBadge}
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.navResults}</h1>
        <p className="mt-2 max-w-3xl text-sm text-zinc-600">{t.transparencyDesc}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="text-3xl font-extrabold text-[#C63337]">{data.stats.supportedTotal}</div>
          <div className="mt-1 text-xs text-zinc-500">Ümumi sosial dəstək əhatəsi</div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="text-3xl font-extrabold text-zinc-900">
            {data.stats.reintegratedFamilies}
          </div>
          <div className="mt-1 text-xs text-zinc-500">Öz ailəsinə qaytarılmış uşaq</div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="text-3xl font-extrabold text-zinc-900">
            {data.stats.schoolAttendance}
          </div>
          <div className="mt-1 text-xs text-zinc-500">Məktəbə cəlb olunma göstəricisi</div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="text-3xl font-extrabold text-emerald-700">
            {data.stats.currentResidents + data.stats.daycareChildren}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            Hazırda aktiv qayğıda ({data.stats.currentResidents} sığınacaq +{' '}
            {data.stats.daycareChildren} günərzi)
          </div>
        </div>
      </div>

      {/* Separate Accounting Summary */}
      <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6">
        <h2 className="text-lg font-bold text-zinc-900">
          Onlayn İanə və Xeyriyyə Satışı Əməliyyatlarının Ayrıca Uçotu
        </h2>
        <p className="mt-1 text-xs text-zinc-600">
          Texniki standartlara uyğun olaraq ianə daxilolmaları və onlayn mağaza satışları bir-birindən
          ayrılıqda qeydiyyata alınır:
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4">
            <span className="text-xs font-semibold text-zinc-500">1. Onlayn İanə Fondu</span>
            <div className="mt-1 text-2xl font-extrabold text-[#C63337]">
              {data.transparencySummary.onlineDonationsTotal} AZN
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Təsdiqlənmiş ianə sayı: {data.transparencySummary.onlineDonationsCount} • Təyinat:
              qidalanma, təhsil, tibbi və psixoloji qayğı
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4">
            <span className="text-xs font-semibold text-zinc-500">
              2. Onlayn Xeyriyyə Mağazası Uçotu
            </span>
            <div className="mt-1 text-2xl font-extrabold text-zinc-900">
              {data.transparencySummary.shopSalesTotal} AZN
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Sifariş sayı: {data.transparencySummary.shopOrdersCount} • Təyinat: xalçaçılıq,
              keramika və rəsm emalatxanalarının təminatı
            </p>
          </div>
        </div>
      </div>

      {/* Downloadable PDF Reports (Monthly + Annual) */}
      <div className="space-y-3.5">
        <h2 className="text-xl font-bold text-zinc-900">
          Elektron Hesabatlar (Aylıq və İllik PDF Sənədlər)
        </h2>
        {data.reports.map((rep) => (
          <div
            key={rep.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                    rep.type === 'monthly'
                      ? 'bg-[#FCF2F2] text-[#C63337]'
                      : rep.type === 'annual'
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {rep.type === 'monthly'
                    ? 'Aylıq Şəffaflıq Hesabatı'
                    : rep.type === 'annual'
                    ? 'İllik Hesabat'
                    : 'Hüquqi Sənəd'}
                </span>
                <span className="text-xs font-semibold text-zinc-500">{rep.year}</span>
                <span className="text-xs text-zinc-400">• {rep.totalIncome}</span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-zinc-900">{rep.title[lang]}</h3>
              <p className="mt-1 text-xs text-zinc-600">{rep.summary[lang]}</p>
            </div>
            <a
              href={rep.fileUrl}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C63337] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A]"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadPdf}</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 6. TƏRƏFDAŞLARIMIZ */
export const PartnersPage: React.FC<SharedPageProps> = ({ lang, data, navigate }) => {
  const [cat, setCat] = useState<string>('all');
  const filtered = data.partners.filter((p) => (cat === 'all' ? true : p.category === cat));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            Birlikdə Daha Güclüyük
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">
            {uiText[lang].navPartners}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Dövlət qurumları, fondlar, beynəlxalq təşkilatlar, korporativ sosial məsuliyyət liderləri
            və vətəndaş cəmiyyəti institutları ilə etibarlı əməkdaşlıq.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('support', 'partnership')}
          className="rounded-xl bg-[#C63337] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A] shrink-0"
        >
          Tərəfdaşlıq müraciəti göndər →
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ['all', 'Hamısı'],
          ['foundation', 'Fondlar'],
          ['government', 'Dövlət qurumları'],
          ['international', 'Beynəlxalq təşkilatlar'],
          ['corporate', 'Korporativ şirkətlər'],
          ['ngo', 'QHT və Mərkəzlər'],
        ].map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setCat(k)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
              cat === k
                ? 'bg-zinc-900 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-subtle"
          >
            <div>
              <div className="flex h-14 items-center justify-center rounded-xl border border-zinc-100 bg-zinc-50 px-3 text-sm font-extrabold tracking-tight text-[#C63337]">
                {p.shortCode}
              </div>
              <h2 className="mt-4 text-sm font-bold text-zinc-900">{p.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{p.role[lang]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 7. MEDİA MƏRKƏZİ (NEWS, GALLERY, VIDEOS, PRESS, PUBLICATIONS) */
export const MediaPage: React.FC<SharedPageProps> = ({ lang, data, subTarget }) => {
  const [tab, setTab] = useState<'news' | 'photos' | 'videos' | 'press'>(
    subTarget === 'photos' || subTarget === 'videos' || subTarget === 'press' ? subTarget : 'news'
  );
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            İctimaiyyətlə Əlaqələr
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{uiText[lang].navMedia}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['news', 'Xəbərlər və elanlar'],
              ['photos', 'Fotoqalereya'],
              ['videos', 'Video və müsahibələr'],
              ['press', 'Mətbuatda “Ümid Yeri” & Nəşrlər'],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                tab === k
                  ? 'bg-[#C63337] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {tab === 'news' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.news.map((n) => (
            <article
              key={n.id}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-subtle"
            >
              <img src={n.image} alt={n.title[lang]} className="h-56 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="rounded bg-[#FCF2F2] px-2 py-0.5 font-semibold text-[#C63337]">
                    {n.category}
                  </span>
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{n.date}</span>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-zinc-900">{n.title[lang]}</h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{n.body[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'photos' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.mediaGallery.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setLightboxImg(g.image)}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-subtle"
            >
              <div className="overflow-hidden">
                <img
                  src={g.image}
                  alt={g.caption[lang]}
                  className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 text-xs font-medium text-zinc-700">{g.caption[lang]}</div>
            </button>
          ))}
        </div>
      )}

      {tab === 'videos' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.mediaVideos.map((v) => (
            <div
              key={v.id}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-subtle"
            >
              <div className="relative">
                <img src={v.thumbnail} alt={v.title[lang]} className="h-48 w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#C63337]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 rounded bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-white">
                  {v.duration}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[11px] text-zinc-400">{v.date}</span>
                <h3 className="mt-1 text-sm font-bold text-zinc-900">{v.title[lang]}</h3>
                <p className="mt-1.5 text-xs text-zinc-600">{v.summary[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'press' && (
        <div className="space-y-4">
          {data.pressMentions.map((pm) => (
            <div
              key={pm.id}
              className="rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <span className="text-xs font-bold text-[#C63337]">{pm.outlet}</span>
                <span className="mx-2 text-zinc-300">•</span>
                <span className="text-xs text-zinc-500">{pm.date}</span>
                <h3 className="mt-1 text-sm font-bold text-zinc-900">{pm.title[lang]}</h3>
              </div>
              <FileText className="h-5 w-5 text-zinc-400 shrink-0" />
            </div>
          ))}
        </div>
      )}

      {lightboxImg && (
        <div
          role="dialog"
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4"
        >
          <img
            src={lightboxImg}
            alt="Fotoqalereya"
            className="max-h-[88vh] max-w-4xl rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
};

/* 8. SƏRBƏST RUBRİKALAR (ALL 7 EDITORIAL COLUMNS) */
export const RubricsPage: React.FC<SharedPageProps> = ({ lang, data, subTarget }) => {
  const initial =
    data.freeRubrics.find((r) => r.id === subTarget) || data.freeRubrics[0];
  const [selected, setSelected] = useState(initial);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
        Müəllif Köşələri və Səmimi Hekayələr
      </span>
      <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{uiText[lang].navRubrics}</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-2">
          {data.freeRubrics.map((r) => {
            const active = r.id === selected.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelected(r)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#C63337] bg-[#FCF2F2]'
                    : 'border-zinc-200 bg-white hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-900">{r.title[lang]}</span>
                  <span className="text-[11px] text-zinc-400">{r.readTime}</span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{r.subtitle[lang]}</p>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 rounded-2xl border border-zinc-200 bg-white p-7 sm:p-10 shadow-subtle">
          <span className="inline-block rounded-full bg-[#FCF2F2] px-3 py-1 text-xs font-bold text-[#C63337]">
            {selected.title[lang]}
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-snug text-zinc-900 sm:text-3xl">
            {selected.subtitle[lang]}
          </h2>
          <p className="mt-2 text-xs font-medium text-zinc-500">
            {selected.author} • Oxu müddəti: {selected.readTime}
          </p>
          <div className="mt-6 border-t border-zinc-100 pt-6 text-sm sm:text-[15px] leading-relaxed text-zinc-700 whitespace-pre-line">
            {selected.content[lang]}
          </div>
        </article>
      </div>
    </div>
  );
};

/* 9. ONLAYN XEYRİYYƏ MAĞAZASI */
export const ShopPage: React.FC<SharedPageProps & { onOpenCart: () => void }> = ({
  lang,
  data,
  onAddToCart,
  onOpenCart,
}) => {
  const t = uiText[lang];
  const [addedId, setAddedId] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
            Sosial Sahibkarlıq və Yaradıcılıq
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.shopPreviewTitle}</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">{t.shopPreviewDesc}</p>
        </div>
        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 hover:border-[#C63337]"
        >
          <ShoppingBag className="h-4 w-4 text-[#C63337]" />
          <span>{t.cartTitle}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.products.map((prod) => {
          const isAdded = addedId === prod.id;
          return (
            <div
              key={prod.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-subtle"
            >
              <div>
                <div className="relative overflow-hidden rounded-xl bg-zinc-100">
                  <img
                    src={prod.image}
                    alt={prod.title[lang]}
                    className="h-60 w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-zinc-800">
                    {prod.category}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-zinc-900">{prod.title[lang]}</h2>
                <p className="mt-1 text-xs font-medium text-[#C63337]">{prod.maker}</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {prod.description[lang]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                <div>
                  <div className="text-lg font-extrabold text-zinc-900">{prod.price} ₼</div>
                  <div className="text-[11px] text-zinc-400">Mövcuddur: {prod.stock} ədəd</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(prod);
                    setAddedId(prod.id);
                    setTimeout(() => setAddedId(null), 1200);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#C63337] text-white hover:bg-[#A8262A]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{t.addedToCart}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>{t.addToCart}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 10. DƏSTƏK MƏRKƏZİ: "MƏN ÜMİD YERİ DOSTUYAM" KARTI, KÖNÜLLÜ OL, TƏRƏFDAŞLIQ */
export const SupportHubPage: React.FC<SharedPageProps> = ({ lang, subTarget, onRefreshData }) => {
  const t = uiText[lang];
  const [tab, setTab] = useState<'friend-card' | 'volunteer' | 'partnership'>(
    subTarget === 'volunteer' || subTarget === 'partnership' ? subTarget : 'friend-card'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tier, setTier] = useState('Aylıq 25 ₼ Gümüş Dost');
  const [area, setArea] = useState('Tədris və fənn hazırlığı dəstəyi');
  const [message, setMessage] = useState('');
  const [resultCard, setResultCard] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: tab,
        fullName,
        email,
        phone,
        tier: tab === 'friend-card' ? tier : undefined,
        area: tab !== 'friend-card' ? area : undefined,
        message,
      }),
    });
    const json = await res.json();
    if (json.ok) {
      setSubmitted(true);
      if (json.application?.cardNumber) {
        setResultCard(json.application.cardNumber);
      }
      onRefreshData();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
          İctimai İştirak və Dəstək
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">
          “Ümid Yeri” ailəsinə qoşulun
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['friend-card', t.friendCardTab, Sparkles],
            ['volunteer', t.volunteerTab, Users],
            ['partnership', t.partnershipTab, Handshake],
          ] as const
        ).map(([k, label, Icon]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setTab(k);
              setSubmitted(false);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
              tab === k
                ? 'bg-[#C63337] text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Live Visual Preview / Info */}
        <div className="lg:col-span-5">
          {tab === 'friend-card' ? (
            <div className="space-y-4">
              {/* Official "Mən Ümid Yeri Dostuyam" Support Card Live Preview */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C63337] via-[#B2292D] to-zinc-900 p-6 text-white shadow-elevated">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/75">
                      Rəsmi Dəstək Kartı
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold">“Mən Ümid Yeri Dostuyam”</h3>
                  </div>
                  <Heart className="h-6 w-6 fill-white/90 text-white" />
                </div>

                <div className="mt-8">
                  <div className="font-mono text-sm tracking-widest text-white/90">
                    {resultCard || 'UY • 2026 • ••••'}
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <div className="text-[10px] uppercase text-white/65">Kart sahibi</div>
                      <div className="text-sm font-bold">
                        {fullName.trim() || 'AD VƏ SOYADINIZ'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase text-white/65">Status</div>
                      <div className="text-xs font-semibold">{tier}</div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600">
                “Mən Ümid Yeri Dostuyam” kartı sahibləri sığınacağın açıq qapı günlərinə, uşaqların
                yaradıcılıq sərgilərinə fəxri dəvət alır və hər ay fərdi şəffaflıq bülleteni ilə
                məlumatlandırılırlar.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6 space-y-4">
              <img
                src="/images/shelter-visit-1.jpg"
                alt="Ümid Yeri"
                className="h-48 w-full rounded-xl object-cover"
              />
              <h3 className="text-lg font-bold text-zinc-900">
                {tab === 'volunteer'
                  ? 'Könüllü kimi bilik və vaxtınızı paylaşın'
                  : 'Korporativ Sosial Məsuliyyət (KSM) Tərəfdaşlığı'}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-600">
                {tab === 'volunteer'
                  ? 'Xarici dil, fənn hazırlığı, rəsm, musiqi, idman, İT və psixoloji dəstək sahələrində könüllülərimiz həftəsonları uşaqların həyatına rəng qatır.'
                  : 'Şirkətiniz sığınacağın tədris siniflərinə sponsorluq edə, məzun gənclərə təcrübə proqramı ayıra və ya korporativ xeyriyyə sifarişləri verə bilər.'}
              </p>
            </div>
          )}
        </div>

        {/* Right: Electronic Application Form */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-subtle">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-3 text-xl font-bold text-zinc-900">
                Müraciətiniz uğurla qeydə alındı!
              </h3>
              {resultCard && (
                <p className="mt-2 text-sm font-semibold text-[#C63337]">
                  Sizin fərdi Dost Kartı nömrəniz: {resultCard}
                </p>
              )}
              <p className="mt-2 text-xs text-zinc-600">
                Koordinatorumuz 1 iş günü ərzində sizinlə əlaqə saxlayacaq.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-6 rounded-xl bg-[#C63337] px-6 py-2.5 text-xs font-semibold text-white"
              >
                Yeni müraciət
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    {tab === 'partnership' ? 'Şirkət / Təşkilat və əlaqələndirici şəxs *' : 'Ad və soyadınız *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">Telefon *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+994 50 000 00 00"
                    className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">E-poçt *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                  />
                </div>

                {tab === 'friend-card' ? (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">
                      Dəstək paketi seçimi
                    </label>
                    <select
                      value={tier}
                      onChange={(e) => setTier(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                    >
                      <option>Aylıq 15 ₼ Dost Dəstəyi</option>
                      <option>Aylıq 25 ₼ Gümüş Dost</option>
                      <option>Aylıq 50 ₼ Qızıl Dost</option>
                      <option>Aylıq 100 ₼ Fəxri Himayədar</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">İstiqamət</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                    >
                      {tab === 'volunteer' ? (
                        <>
                          <option>Tədris və fənn hazırlığı dəstəyi</option>
                          <option>İncəsənət, musiqi və idman məşğələləri</option>
                          <option>Psixoloji və sosial iş dəstəyi</option>
                          <option>Media, foto və tədbir təşkili</option>
                        </>
                      ) : (
                        <>
                          <option>Korporativ maliyyə və layihə sponsorluğu</option>
                          <option>Məzun gənclərin iş və təcrübə proqramı</option>
                          <option>Texniki, qida və tədris təminatı</option>
                          <option>Korporativ əl işi hədiyyə sifarişi</option>
                        </>
                      )}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">Qeyd və təklifiniz</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white hover:bg-[#A8262A]"
              >
                Elektron müraciəti göndər
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* 11. BİZİMLƏ ƏLAQƏ */
export const ContactPage: React.FC<SharedPageProps> = ({ lang, onRefreshData }) => {
  const t = uiText[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'contact', fullName, email, phone, message }),
    });
    if (res.ok) {
      setSent(true);
      setMessage('');
      onRefreshData();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#C63337]">
          Açıq Qapı və Ünsiyyət
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-zinc-900">{t.navContact}</h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-[#C63337] shrink-0" />
              <div>
                <h3 className="text-xs font-bold uppercase text-zinc-500">Ünvan</h3>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900">{t.addressValue}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-[#C63337] shrink-0" />
              <div>
                <h3 className="text-xs font-bold uppercase text-zinc-500">Telefon nömrələri</h3>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900">(+994 12) 556-19-16</p>
                <p className="text-sm text-zinc-700">(+994 50) 311-65-30 • (+994 55) 311-65-30</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-[#C63337] shrink-0" />
              <div>
                <h3 className="text-xs font-bold uppercase text-zinc-500">Elektron poçt</h3>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900">contact@umidyeri.org</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-[#C63337] shrink-0" />
              <div>
                <h3 className="text-xs font-bold uppercase text-zinc-500">İş rejimi</h3>
                <p className="mt-0.5 text-xs text-zinc-700">{t.workingHours}</p>
              </div>
            </div>
          </div>

          {/* Clean Visual Map Card for Bina Settlement, Khazar District */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900">
                Xəritədə məkan: Xəzər rayonu, Binə qəsəbəsi
              </span>
              <a
                href="https://maps.google.com/?q=Umid+Yeri+Bina+Baku"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#C63337] hover:underline"
              >
                Google Maps-də aç ↗
              </a>
            </div>
            <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-100 p-4 text-xs text-zinc-600">
              <div className="flex items-center gap-2 font-semibold text-zinc-800">
                <MapPin className="h-4 w-4 text-[#C63337]" />
                <span>40.4562° N, 50.0869° E — Binə qəs., İmadəddin Nəsimi küç., AZ1045</span>
              </div>
              <p className="mt-1.5 text-[11px] text-zinc-500">
                Koroğlu metrosu istiqamətindən 160 və 171 saylı marşrut xətləri ilə rahat gediş-gəliş
                təmin olunur.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-subtle">
          <h2 className="text-xl font-bold text-zinc-900">Elektron müraciət forması</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Sualınız, təklifiniz və ya sosial qayğıya ehtiyacı olan uşaq barədə məlumatınız varsa,
            bizə yazın.
          </p>

          {sent ? (
            <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-sm font-medium text-emerald-800">
              Müraciətiniz qəbul edildi. Ən qısa zamanda cavablandırılacaq.
            </div>
          ) : (
            <form onSubmit={handleSend} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ad və soyadınız *"
                  className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Əlaqə telefonu *"
                  className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-poçt ünvanınız *"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Müraciətinizin mətni *"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm focus:border-[#C63337] focus:outline-none"
              />
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Şəxsi məlumatlarınız tam məxfi saxlanılır</span>
                </span>
                <button
                  type="submit"
                  className="rounded-xl bg-[#C63337] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#A8262A]"
                >
                  Göndər
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
