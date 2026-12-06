import { router } from 'expo-router';
import { Heart } from 'phosphor-react-native';
import { View } from 'react-native';

import { Btn, Header, Screen, Txt } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { C } from '@/lib/theme';

// shortcut: empty state only; shortlisting needs login, which arrives with milestone 2
export default function Shortlist() {
  const { t } = useT();
  return (
    <Screen>
      <Header title={t('slTitle')} back={false} />
      <View style={{ alignItems: 'center', gap: 16, paddingTop: 40 }}>
        <Heart size={56} color={C.moss} />
        <Txt style={{ textAlign: 'center' }}>{t('slEmpty')}</Txt>
        <Btn label={t('browse')} onPress={() => router.navigate('/home')} style={{ alignSelf: 'stretch' }} />
      </View>
    </Screen>
  );
}
