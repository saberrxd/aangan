import { router } from 'expo-router';
import { View } from 'react-native';

import { AddressSearch } from '@/components/AddressSearch';
import { Header, Opt, Screen, Txt, s } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { AREAS, PICK, type Loc } from '@/lib/places';
import { useApp } from '@/lib/store';

export default function LocationScreen() {
  const { t, L } = useT();
  const { pin, set } = useApp();

  const check = (loc: Loc) => {
    if (AREAS[loc.pin]) {
      set({ pin: loc.pin, area: loc.pin, onboarded: true });
      router.replace('/home');
    } else {
      set({ pin: loc.pin, waitlisted: false });
      router.push('/waitlist');
    }
  };

  return (
    <Screen>
      <Header title={t('whereTitle')} sub={t('whereSub')} />
      <AddressSearch label={t('areaL')} onPick={check} />
      <Txt w={600} style={{ marginTop: 20, marginBottom: 10 }}>{t('orPick')}</Txt>
      <View style={s.wrap}>
        {PICK.map(([p, name]) => (
          <Opt key={p} label={L(name)} on={pin === p} onPress={() => check({ label: L(name), pin: p })} />
        ))}
      </View>
    </Screen>
  );
}
