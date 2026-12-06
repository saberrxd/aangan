import { Redirect, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Btn, H2, Opt, Sub, Txt, s } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { useApp } from '@/lib/store';
import { C } from '@/lib/theme';

export default function Welcome() {
  const { t } = useT();
  const { lang, onboarded, set } = useApp();
  if (onboarded) return <Redirect href="/home" />;

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: C.tulsi }]} edges={['top']}>
      <View style={st.hero}>
        <View style={st.mark} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={st.dot} />
        </View>
        <Txt w={700} size={64} color={C.on} style={{ marginTop: 'auto', letterSpacing: -1 }}>aangan</Txt>
        <Txt size={20} color={C.on} style={{ marginTop: 10, maxWidth: 300 }}>{t('tagline')}</Txt>
      </View>
      <View style={st.panel}>
        <H2>{t('chooseLang')}</H2>
        <View style={[s.wrap, { marginTop: 4 }]}>
          <Opt label="English" on={lang === 'en'} onPress={() => set({ lang: 'en' })} />
          <Opt label="हिन्दी" on={lang === 'hi'} onPress={() => set({ lang: 'hi' })} />
        </View>
        <Sub style={{ marginTop: 12, marginBottom: 20 }}>{t('changeLater')}</Sub>
        <Btn label={t('continue')} onPress={() => router.push('/location')} />
      </View>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  hero: { flex: 1, minHeight: 300, padding: 24, paddingTop: 32 },
  mark: { width: 76, height: 76, borderRadius: 24, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 26, height: 26, borderRadius: 13, backgroundColor: C.haldi },
  panel: { backgroundColor: C.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 32 },
});
