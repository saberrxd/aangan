import { router } from 'expo-router';
import { CalendarBlank } from 'phosphor-react-native';
import { View } from 'react-native';

import { Btn, Header, Screen, Txt } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { C } from '@/lib/theme';

// shortcut: empty state only; booking and the trial timeline arrive with milestone 3
export default function Trials() {
  const { t } = useT();
  return (
    <Screen>
      <Header title={t('trialsTitle')} back={false} />
      <View style={{ alignItems: 'center', gap: 16, paddingTop: 40 }}>
        <CalendarBlank size={56} color={C.moss} />
        <Txt style={{ textAlign: 'center' }}>{t('noTrial')}</Txt>
        <Btn label={t('browse')} onPress={() => router.navigate('/home')} style={{ alignSelf: 'stretch' }} />
      </View>
    </Screen>
  );
}
