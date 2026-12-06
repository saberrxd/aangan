// Mirrors the planned `home_sections` table: the server sends rows, the app has one component per type,
// and skips types it doesn't know so an old APK never crashes on a new section.
export type Section =
  | { type: 'banner'; sort: number }
  | { type: 'nanny_list'; sort: number; payload: { from: number; to: number } }
  | { type: 'evidence'; sort: number }
  | { type: 'carousel'; sort: number; payload: { items: [icon: string, key: string][] } }
  | { type: 'trust_strip'; sort: number; payload: { items: [icon: string, key: string][] } }
  | { type: string; sort: number; payload?: unknown };

export const SECTIONS: Section[] = [
  { type: 'banner', sort: 1 },
  { type: 'nanny_list', sort: 2, payload: { from: 0, to: 2 } },
  { type: 'evidence', sort: 3 },
  { type: 'carousel', sort: 4, payload: { items: [['CalendarCheck', 'c1'], ['FileText', 'c2'], ['UsersThree', 'c3']] } },
  { type: 'nanny_list', sort: 5, payload: { from: 2, to: 99 } },
  { type: 'trust_strip', sort: 6, payload: { items: [['IdentificationCard', 'tr1'], ['ShieldCheck', 'tr2'], ['FirstAid', 'tr3'], ['PhoneCall', 'tr4']] } },
  { type: 'festive_icons', sort: 7 }, // unknown on purpose: proves unknown types are skipped
];
