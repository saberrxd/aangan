import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import { useApp, type Lang } from './store';

const T: Record<Lang, Record<string, unknown>> = { en, hi };
export type Vars = Record<string, string | number>;

export const tr = (lang: Lang, k: string, v: Vars = {}) =>
  String(T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => String(v[x] ?? ''));

export function useT() {
  const lang = useApp((s) => s.lang);
  const mon = T[lang]._mon as string[];
  return {
    lang,
    t: (k: string, v?: Vars) => tr(lang, k, v),
    /** Pick the current language from a { en, hi } value. */
    L: (o: { en: string; hi?: string }) => o[lang] ?? o.en,
    /** [day, monthIndex] to "12 Mar" */
    date: (d: [number, number]) => `${d[0]} ${mon[d[1]]}`,
  };
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
