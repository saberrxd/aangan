import { AnekDevanagari_400Regular } from '@expo-google-fonts/anek-devanagari/400Regular';
import { AnekDevanagari_500Medium } from '@expo-google-fonts/anek-devanagari/500Medium';
import { AnekDevanagari_600SemiBold } from '@expo-google-fonts/anek-devanagari/600SemiBold';
import { AnekDevanagari_700Bold } from '@expo-google-fonts/anek-devanagari/700Bold';
import { AnekLatin_400Regular } from '@expo-google-fonts/anek-latin/400Regular';
import { AnekLatin_500Medium } from '@expo-google-fonts/anek-latin/500Medium';
import { AnekLatin_600SemiBold } from '@expo-google-fonts/anek-latin/600SemiBold';
import { AnekLatin_700Bold } from '@expo-google-fonts/anek-latin/700Bold';

/** Brand palette from the case study. White background always; colour carries contrast. */
export const C = {
  bg: '#FFFFFF',
  ink: '#1C2A24',
  moss: '#5A6B62',
  seam: '#CCD6CE',
  line: '#7D8D84', // control borders: darker than seam so inputs are easy to spot
  tint: '#EEF2EB', // Limewash, used only as a tint
  tulsi: '#2D5E4C', // actions, verified facts
  on: '#F3F7F4', // text on Tulsi
  haldi: '#F1B434', // only what families report
  sindoor: '#B3261E', // only safety
};

export const FONTS = {
  AnekLatin_400Regular, AnekLatin_500Medium, AnekLatin_600SemiBold, AnekLatin_700Bold,
  AnekDevanagari_400Regular, AnekDevanagari_500Medium, AnekDevanagari_600SemiBold, AnekDevanagari_700Bold,
};

export type Weight = 400 | 500 | 600 | 700;
const NAMES = { 400: '400Regular', 500: '500Medium', 600: '600SemiBold', 700: '700Bold' } as const;

// Android can't fall back from Anek Latin to Anek Devanagari per glyph, so Hindi uses the Devanagari family (it also has Latin letters).
export const font = (lang: 'en' | 'hi', w: Weight = 400) =>
  `${lang === 'hi' ? 'AnekDevanagari' : 'AnekLatin'}_${NAMES[w]}`;
