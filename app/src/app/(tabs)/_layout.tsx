import { Tabs } from 'expo-router';
import { CalendarCheck, Heart, MagnifyingGlass, UserCircle, type Icon } from 'phosphor-react-native';

import { useT } from '@/lib/i18n';
import { C, font } from '@/lib/theme';

const TABS: [name: string, label: string, icon: Icon][] = [
  ['home', 'find', MagnifyingGlass],
  ['trials', 'trials', CalendarCheck],
  ['shortlist', 'shortlist', Heart],
  ['account', 'accTitle', UserCircle],
];

export default function TabLayout() {
  const { t, lang } = useT();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.tulsi,
        tabBarInactiveTintColor: C.moss,
        tabBarStyle: { backgroundColor: C.bg, borderTopWidth: 2, borderTopColor: C.tulsi, height: 72, paddingTop: 6 },
        tabBarLabelStyle: { fontFamily: font(lang, 600), fontSize: 13 },
        sceneStyle: { backgroundColor: C.bg },
      }}>
      {TABS.map(([name, label, I]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{ title: t(label), tabBarIcon: ({ color, focused }) => <I size={26} color={String(color)} weight={focused ? 'fill' : 'regular'} /> }}
        />
      ))}
    </Tabs>
  );
}
