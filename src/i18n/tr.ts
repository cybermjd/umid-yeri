import { Lang } from '../types';

export function tr(lang: Lang, az: string, en: string, ru: string): string {
  if (lang === 'en') return en;
  if (lang === 'ru') return ru;
  return az;
}
