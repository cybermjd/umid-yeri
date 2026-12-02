import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Lock, Heart } from 'lucide-react';
import { Lang, PageRoute } from '../types';
import { uiText } from '../i18n/translations';
import { tr } from '../i18n/tr';

interface FooterProps {
  lang: Lang;
  navigate: (r: PageRoute, sub?: string) => void;
  onOpenDonate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, navigate, onOpenDonate }) => {
  const t = uiText[lang];

  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand & Mission */}
          <div>
            <img
              src="/images/logo-white.png"
              alt="Ümid Yeri Cəmiyyəti"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 text-xs leading-relaxed text-zinc-400">
              {tr(
                lang,
                '1997-ci ildən etibarən valideyn himayəsindən məhrum olmuş və çətin həyat şəraitində yaşayan uşaqların sosial müdafiəsi, reabilitasiyası, təhsili və cəmiyyətə inteqrasiyası naminə fəaliyyət göstərir.',
                'Operating since 1997 to provide safe shelter, psychological rehabilitation, schooling, and social reintegration for vulnerable children in Azerbaijan.',
                'С 1997 года осуществляет социальную защиту, психологическую реабилитацию, обучение и интеграцию в общество детей, оказавшихся в трудной жизненной ситуации.'
              )}
            </p>
            <button
              type="button"
              onClick={onOpenDonate}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C63337] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A8262A] transition-colors"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>{t.donateBtn}</span>
            </button>
          </div>

          {/* Col 2: Main Rubrics */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {tr(lang, 'Əsas bölmələr', 'Navigation', 'Разделы сайта')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-white">
                  {t.navAbout}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('activities')}
                  className="hover:text-white"
                >
                  {t.navActivities}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('pathway')}
                  className="hover:text-white"
                >
                  {t.pathwayTitle}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="hover:text-white"
                >
                  {t.navProjects}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('results')}
                  className="hover:text-white"
                >
                  {t.navResults} (PDF)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('rubrics')}
                  className="hover:text-white"
                >
                  {t.navRubrics}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Services & Future */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {tr(lang, 'Onlayn xidmətlər', 'Online Services', 'Онлайн-сервисы')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="hover:text-white"
                >
                  {t.onlineShopCard}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('support', 'friend-card')}
                  className="hover:text-white"
                >
                  {t.friendCardTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('support', 'volunteer')}
                  className="hover:text-white"
                >
                  {t.volunteerTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('support', 'partnership')}
                  className="hover:text-white"
                >
                  {t.partnershipTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('projects', 'future')}
                  className="hover:text-white"
                >
                  {tr(
                    lang,
                    'Ümid Media & Ümid Məzunları',
                    'Umid Media & Umid Alumni',
                    'Умид Медиа и Выпускники'
                  )}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('admin')}
                  className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"
                >
                  <Lock className="h-3 w-3" />
                  <span>{t.adminPanel}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Official Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.navContact}
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C63337]" />
                <span>{t.addressValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C63337]" />
                <div>
                  <a href="tel:+994125561916" className="hover:text-white block">
                    (+994 12) 556-19-16
                  </a>
                  <a href="tel:+994503116530" className="hover:text-white block">
                    (+994 50) 311-65-30 · (+994 55) 311-65-30
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C63337]" />
                <a href="mailto:contact@umidyeri.org" className="hover:text-white">
                  contact@umidyeri.org
                </a>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-[11px] text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>
                {tr(
                  lang,
                  'SSL / HTTPS • Şəxsi məlumatların məxfiliyi qorunur',
                  'SSL / HTTPS • Personal & payment data protected',
                  'SSL / HTTPS • Защита персональных и платёжных данных'
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© 1997–2026 {t.footerRights}</p>
          <p className="text-zinc-400">“Ümid Yeri” — {t.slogan}</p>
        </div>
      </div>
    </footer>
  );
};
