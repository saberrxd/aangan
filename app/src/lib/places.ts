import { decode, encode } from './digipin.ts';

export type Txt = { en: string; hi: string };

/** Served areas, keyed by pincode. */
export const AREAS: Record<string, Txt> = {
  '560102': { en: 'HSR Layout', hi: 'एचएसआर लेआउट' },
  '560034': { en: 'Koramangala', hi: 'कोरमंगला' },
  '560038': { en: 'Indiranagar', hi: 'इंदिरानगर' },
};
/** Quick picks on the location screen; Whitefield is shown but not served yet. */
export const PICK: [string, Txt][] = [
  ...Object.entries(AREAS),
  ['560066', { en: 'Whitefield', hi: 'व्हाइटफ़ील्ड' }],
];

// shortcut: sample places and "within 3 km of an area centre"; the real app uses a places API (Ola Maps or Mappls) and pincode boundaries
export const PLACES: [name: string, pin: string, lat: number, lon: number][] = [
  ['27th Main Road, HSR Layout Sector 1', '560102', 12.915, 77.65],
  ['19th Main Road, HSR Layout Sector 2', '560102', 12.912, 77.644],
  ['HSR Layout Sector 6', '560102', 12.909, 77.635],
  ['Koramangala 1st Block', '560034', 12.929, 77.628],
  ['Koramangala 3rd Block', '560034', 12.93, 77.62],
  ['Koramangala 4th Block', '560034', 12.933, 77.63],
  ['100 Feet Road, Indiranagar', '560038', 12.971, 77.641],
  ['12th Main Road, HAL 2nd Stage, Indiranagar', '560038', 12.97, 77.639],
  ['CMH Road, Indiranagar', '560038', 12.978, 77.64],
  ['ITPL Main Road, Whitefield', '560066', 12.986, 77.73],
  ['Whitefield Main Road', '560066', 12.97, 77.749],
];
const CENTRES: Record<string, [number, number]> = {
  '560102': [12.9116, 77.6474],
  '560034': [12.9352, 77.6245],
  '560038': [12.9719, 77.6412],
  '560066': [12.9698, 77.75],
};

export const areaName = (pin: string) => PICK.find(([p]) => p === pin)?.[1];

/** Pincode of the area whose centre is within 3 km, or '' if none. */
export function nearPin(lat: number, lon: number): string {
  let best = '', min = 3;
  for (const [pin, [x, y]] of Object.entries(CENTRES)) {
    const km = Math.hypot((lat - x) * 111, (lon - y) * 108);
    if (km < min) { min = km; best = pin; }
  }
  return best;
}

/** A picked location. `label` is a place name, a DIGIPIN, or empty for "current location". */
export type Loc = { label: string; pin: string; lat?: number; lon?: number; digipin?: string };

export type Suggestion =
  | { kind: 'digipin'; loc: Loc }
  | { kind: 'pincode'; loc: Loc }
  | { kind: 'place'; loc: Loc }
  | { kind: 'none' };

/** What the search box offers for a query. `forAddress` hides the bare-pincode row (a pincode is not an address). */
export function suggest(query: string, forAddress = false): Suggestion[] {
  const q = query.trim();
  if (q.length < 2) return [];
  const dp = decode(q);
  if (dp) return [{ kind: 'digipin', loc: { label: '', pin: nearPin(dp.lat, dp.lon), lat: dp.lat, lon: dp.lon, digipin: dp.code } }];
  if (!forAddress && /^\d{6}$/.test(q)) return [{ kind: 'pincode', loc: { label: q, pin: q } }];
  const lq = q.toLowerCase();
  const hits = PLACES.filter(([name, pin]) =>
    [name, pin, areaName(pin)?.hi ?? ''].join(' ').toLowerCase().includes(lq)
  ).slice(0, 5);
  if (!hits.length) return [{ kind: 'none' }];
  return hits.map(([name, pin, lat, lon]) => ({ kind: 'place', loc: { label: name, pin, lat, lon, digipin: encode(lat, lon) ?? undefined } }));
}

/** From GPS coordinates. Returns null outside India's DIGIPIN area. */
export function fromCoords(lat: number, lon: number): Loc | null {
  const digipin = encode(lat, lon);
  return digipin ? { label: '', pin: nearPin(lat, lon), lat, lon, digipin } : null;
}
