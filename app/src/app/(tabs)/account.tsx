import { router } from 'expo-router';
import { View } from 'react-native';

import { Btn, Card, H2, Header, Opt, Screen, Sub, Txt, s } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { areaName } from '@/lib/places';
import { useApp } from '@/lib/store';

// shortcut: language and area only; login, family details and data deletion arrive with milestone 2
export default function Account() {
  const { t, L } = useT();
  const { lang, area, set } = useApp();
  return (
    <Screen>
      <Header title={t('accTitle')} back={false} />
      <Card>
        <Sub>{t('notLogged')}</Sub>
      </Card>
      <Card>
        <H2>{t('lang')}</H2>
        <View style={[s.wrap, { marginTop: 4 }]}>
          <Opt label="English" on={lang === 'en'} onPress={() => set({ lang: 'en' })} />
          <Opt label="हिन्दी" on={lang === 'hi'} onPress={() => set({ lang: 'hi' })} />
        </View>
      </Card>
      <Card>
        <H2>{t('areaL')}</H2>
        <Txt style={{ marginBottom: 14 }}>{L(areaName(area)!)}</Txt>
        <Btn ghost label={t('change')} onPress={() => router.push('/location')} />
      </Card>
    </Screen>
  );
}
