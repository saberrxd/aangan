import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Lang = 'en' | 'hi';
export type Filter = 'all' | 'out' | 'in' | 'f_infant';

type App = {
  lang: Lang;
  onboarded: boolean; // picked a language and a served area at least once
  area: string; // served pincode the home screen shows
  pin: string; // last checked pincode, may be unserved (waitlist)
  waitlisted: boolean;
  filter: Filter;
  set: (p: Partial<Omit<App, 'set'>>) => void;
};

export const useApp = create<App>()(
  persist(
    (set) => ({ lang: 'en', onboarded: false, area: '560102', pin: '', waitlisted: false, filter: 'all', set: (p) => set(p) }),
    { name: 'aangan', storage: createJSONStorage(() => AsyncStorage), partialize: ({ set, ...s }) => s }
  )
);
