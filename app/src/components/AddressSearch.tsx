import * as Location from 'expo-location';
import { Crosshair, EnvelopeSimple, Hash, MagnifyingGlass, MapPin, Question } from 'phosphor-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { useT } from '@/lib/i18n';
import { format } from '@/lib/digipin';
import { areaName, fromCoords, suggest, type Loc } from '@/lib/places';
import { useApp } from '@/lib/store';
import { C, font } from '@/lib/theme';
import { ErrorText, Txt } from './ui';

type Props = { label: string; forAddress?: boolean; onPick: (loc: Loc) => void };

/** One box for a street or area, a pincode or a DIGIPIN, plus "use my current location". */
export function AddressSearch({ label, forAddress, onPick }: Props) {
  const { t, L } = useT();
  const lang = useApp((st) => st.lang);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [about, setAbout] = useState(false);
  const list = suggest(q, forAddress);
  const area = (pin: string) => { const a = areaName(pin); return a ? L(a) : ''; };

  const submit = () => {
    const first = list.find((x) => x.kind !== 'none');
    if (first && 'loc' in first) onPick(first.loc);
    else setErr(t('pinErr'));
  };

  const locate = async () => {
    setErr('');
    setBusy(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') throw new Error('denied');
      const p = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const loc = fromCoords(p.coords.latitude, p.coords.longitude);
      if (!loc) throw new Error('outside');
      onPick({ ...loc, label: t('pinned') });
    } catch {
      setErr(t('locFail'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View>
      <Txt w={600} style={{ marginBottom: 8 }} nativeID="q-label">{label}</Txt>
      <View style={st.box}>
        <MagnifyingGlass size={22} color={C.moss} />
        <TextInput
          value={q}
          onChangeText={(v) => { setQ(v); setErr(''); }}
          onSubmitEditing={submit}
          placeholder={t('srch')}
          placeholderTextColor={C.moss}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabelledBy="q-label"
          style={[st.input, { fontFamily: font(lang) }]}
        />
      </View>
      <Txt size={15} color={C.moss} style={{ marginTop: 6 }}>{t('pinHelp')}</Txt>

      <View style={{ gap: 8, marginTop: list.length ? 10 : 0 }}>
        {list.map((x, i) => {
          if (x.kind === 'none') return <Txt key="none" size={15} color={C.moss}>{t('pinErr')}</Txt>;
          const { loc } = x;
          const [I, title, sub] =
            x.kind === 'digipin' ? [Hash, t('useDP', { d: format(loc.digipin!) }), loc.pin ? t('near', { a: area(loc.pin) }) : '']
            : x.kind === 'pincode' ? [EnvelopeSimple, t('usePin', { p: loc.pin }), area(loc.pin)]
            : [MapPin, loc.label, `${area(loc.pin)} ${loc.pin}`];
          return (
            <Pressable key={i} accessibilityRole="button" onPress={() => onPick(loc)} style={({ pressed }) => [st.sug, pressed && { backgroundColor: C.tint }]}>
              <I size={22} color={C.tulsi} />
              <View style={{ flex: 1 }}>
                <Txt>{title}</Txt>
                {sub ? <Txt size={14} color={C.moss}>{sub}</Txt> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
      {err ? <ErrorText>{err}</ErrorText> : null}

      <Pressable accessibilityRole="button" onPress={locate} disabled={busy} style={({ pressed }) => [st.geo, pressed && { backgroundColor: C.tint }]}>
        {busy ? <ActivityIndicator color={C.tulsi} /> : <Crosshair size={22} color={C.tulsi} />}
        <Txt w={600} color={C.tulsi}>{busy ? t('locating') : t('useLoc')}</Txt>
      </Pressable>

      <Pressable accessibilityRole="button" accessibilityState={{ expanded: about }} onPress={() => setAbout(!about)} style={st.about}>
        <Question size={20} color={C.tulsi} />
        <Txt w={600} color={C.tulsi}>{t('dpWhat')}</Txt>
      </Pressable>
      {about && <Txt color={C.moss} style={{ marginBottom: 8 }}>{t('dpAbout')}</Txt>}
    </View>
  );
}

const st = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, borderRadius: 14, borderWidth: 2, borderColor: C.line, paddingHorizontal: 14 },
  input: { flex: 1, fontSize: 17, color: C.ink, paddingVertical: 10 },
  sug: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: C.seam, borderRadius: 16 },
  geo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 52, marginTop: 14, borderWidth: 2, borderColor: C.tulsi, borderRadius: 999 },
  about: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, marginTop: 4 },
});
