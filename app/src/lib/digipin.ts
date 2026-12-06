// DIGIPIN, ported from India Post's reference code (github.com/INDIAPOST-gov/digipin):
// a 4x4 grid split 10 times over India's bounding box, ending in a cell of about 4 m.
const GRID = 'FC98J327K456LMPT';
const B = { minLat: 2.5, maxLat: 38.5, minLon: 63.5, maxLon: 99.5 };

export function encode(lat: number, lon: number): string | null {
  if (!(lat >= B.minLat && lat <= B.maxLat && lon >= B.minLon && lon <= B.maxLon)) return null;
  let a = B.minLat, b = B.maxLat, c = B.minLon, d = B.maxLon, s = '';
  for (let i = 0; i < 10; i++) {
    const la = (b - a) / 4, lo = (d - c) / 4;
    const r = Math.max(0, Math.min(3, 3 - Math.floor((lat - a) / la)));
    const k = Math.max(0, Math.min(3, Math.floor((lon - c) / lo)));
    s += GRID[r * 4 + k];
    b = a + la * (4 - r);
    a = a + la * (3 - r);
    c = c + lo * k;
    d = c + lo;
  }
  return s;
}

/** Accepts the code with or without dashes or spaces, any case. Returns the cell centre. */
export function decode(input: string): { lat: number; lon: number; code: string } | null {
  const s = String(input).toUpperCase().replace(/[\s-]/g, '');
  if (!/^[2-9CFJKLMPT]{10}$/.test(s)) return null;
  let a = B.minLat, b = B.maxLat, c = B.minLon, d = B.maxLon;
  for (const ch of s) {
    const i = GRID.indexOf(ch), r = i >> 2, k = i & 3, la = (b - a) / 4, lo = (d - c) / 4;
    b = b - la * r;
    a = b - la;
    c = c + lo * k;
    d = c + lo;
  }
  return { lat: (a + b) / 2, lon: (c + d) / 2, code: s };
}

export const format = (s: string) => `${s.slice(0, 3)}-${s.slice(3, 6)}-${s.slice(6)}`;
