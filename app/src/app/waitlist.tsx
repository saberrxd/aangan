import { router } from 'expo-router';
import { CheckCircle } from 'phosphor-react-native';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { Btn, Card, ErrorText, Header, Screen, Txt } from '@/components/ui';
import { useT } from '@/lib/i18n';
import { AREAS } from '@/lib/places';
import { useApp } from '@/lib/store';
import { C, font } from '@/lib/theme';

export default function Waitlist() {
  const { t, lang } = useT();
  const { pin, waitlisted, set } = useApp();
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState(false);
  const where = pin && !AREAS[pin] ? pin : t('thatArea');

  // shortcut: the number is only kept on this phone; the real app writes it to a waitlist table
  const join = () => {
    if (phone && !/^[6-9]\d{9}$/.test(phone)) return setErr(true);
    set({ waitlisted: true });
  };

  return (
    <Screen bar={!waitlisted ? <Btn label={t('joinWait')} onPress={join} style={{ flex: 1 }} /> : undefined}>
      <Header title={t('notYet', { pin: where })} />
      <Card><Txt>{t('waitSub')}</Txt></Card>
      {waitlisted ? (
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: C.tint, borderRadius: 16, padding: 16 }}>
          <CheckCircle size={28} color={C.tulsi} weight="fill" />
          <Txt style={{ flex: 1 }}>{t('onList', { pin: where })}</Txt>
        </View>
      ) : (
        <View>
          <Txt w={600} style={{ marginBottom: 8 }} nativeID="wph">{t('phoneOpt')}</Txt>
          <TextInput
            value={phone}
            onChangeText={(v) => { setPhone(v.replace(/\D/g, '')); setErr(false); }}
            keyboardType="phone-pad"
            maxLength={10}
            autoComplete="tel"
            accessibilityLabelledBy="wph"
            style={{ minHeight: 52, borderRadius: 14, borderWidth: 2, borderColor: C.line, paddingHorizontal: 14, fontSize: 17, color: C.ink, fontFamily: font(lang) }}
          />
          {err && <ErrorText>{t('phoneErr')}</ErrorText>}
        </View>
      )}
      <Btn ghost label={t('tryOther')} onPress={() => router.replace('/location')} style={{ marginTop: 20 }} />
    </Screen>
  );
}
