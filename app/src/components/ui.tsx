import { router } from 'expo-router';
import { ArrowLeft, Check, type Icon } from 'phosphor-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useT } from '@/lib/i18n';
import { useApp } from '@/lib/store';
import { C, font, type Weight } from '@/lib/theme';

/** All text goes through here so the right Anek family is used for the current language. */
export function Txt({ w = 400, size = 17, color = C.ink, style, ...p }: TextProps & { w?: Weight; size?: number; color?: string }) {
  const lang = useApp((s) => s.lang);
  // Devanagari needs taller lines than Latin
  const lh = Math.round(size * (lang === 'hi' ? 1.55 : 1.4));
  return <Text {...p} style={[{ fontFamily: font(lang, w), fontSize: size, lineHeight: lh, color }, style]} />;
}
export const H1 = (p: TextProps) => <Txt w={700} size={30} accessibilityRole="header" {...p} />;
export const H2 = (p: TextProps) => <Txt w={600} size={20} accessibilityRole="header" {...p} />;
export const Sub = (p: TextProps) => <Txt color={C.moss} size={16} {...p} />;

type BtnProps = { label: string; onPress: () => void; ghost?: boolean; icon?: Icon; style?: StyleProp<ViewStyle>; disabled?: boolean };
export function Btn({ label, onPress, ghost, icon: I, style, disabled }: BtnProps) {
  const fg = ghost ? C.tulsi : C.on;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [s.btn, ghost && s.ghost, pressed && s.pressed, disabled && { opacity: 0.5 }, style]}>
      {I && <I size={22} color={fg} />}
      <Txt w={600} size={18} color={fg} numberOfLines={1}>{label}</Txt>
    </Pressable>
  );
}

/** A choice pill. Selected ones show a check mark, so the state doesn't rely on colour alone. */
export function Opt({ label, on, onPress }: { label: string; on?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!on }}
      onPress={onPress}
      style={({ pressed }) => [s.opt, on && s.optOn, pressed && s.pressed]}>
      {on && <Check size={18} weight="bold" color={C.tulsi} />}
      <Txt w={on ? 600 : 500} size={17} color={on ? C.tulsi : C.ink}>{label}</Txt>
    </Pressable>
  );
}

const CHIP = {
  v: { backgroundColor: C.tulsi, borderColor: C.tulsi, color: C.on }, // verified
  o: { backgroundColor: 'transparent', borderColor: C.tulsi, color: C.tulsi }, // in progress
  r: { backgroundColor: 'transparent', borderColor: C.haldi, color: C.ink }, // references (family-reported)
  f: { backgroundColor: C.haldi, borderColor: C.haldi, color: C.ink }, // families say
};
export function Chip({ kind, label, icon: I }: { kind: keyof typeof CHIP; label: string; icon?: Icon }) {
  const { color, ...box } = CHIP[kind];
  return (
    <View style={[s.chip, box]}>
      {I && <I size={16} color={color} weight="bold" />}
      <Txt w={600} size={15} color={color}>{label}</Txt>
    </View>
  );
}

export const Card = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[s.card, style]}>{children}</View>;

export const Tag = ({ label }: { label: string }) => (
  <View style={s.tag}><Txt w={600} size={14} color={C.moss}>{label}</Txt></View>
);

/** Label/value rows, like a definition list. */
export function Rows({ rows, style }: { rows: [string, string][]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      {rows.map(([k, v]) => (
        <View key={k} style={s.row}>
          <Txt color={C.moss}>{k}</Txt>
          <Txt style={{ flexShrink: 1, textAlign: 'right' }}>{v}</Txt>
        </View>
      ))}
    </View>
  );
}

export const ErrorText = ({ children }: { children: string }) => (
  <Txt w={500} size={16} color={C.sindoor} style={{ marginTop: 6 }} accessibilityLiveRegion="polite">{children}</Txt>
);

/** Screen with a white background, safe-area padding and an optional sticky bottom bar. */
export function Screen({ children, bar, scroll = true, pad = true }: { children: ReactNode; bar?: ReactNode; scroll?: boolean; pad?: boolean }) {
  const body = pad ? <View style={s.pad}>{children}</View> : children;
  return (
    <SafeAreaView style={s.screen} edges={['top', 'left', 'right']}>
      {scroll ? <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 24 }}>{body}</ScrollView> : body}
      {bar && <View style={s.bar}>{bar}</View>}
    </SafeAreaView>
  );
}

/** Title block with a back button that names nothing and goes back one step. */
export function Header({ title, sub, back = true }: { title: string; sub?: string; back?: boolean }) {
  const { t } = useT();
  return (
    <View style={s.hd}>
      {back && (
        <Pressable accessibilityRole="button" accessibilityLabel={t('back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={({ pressed }) => [s.bk, pressed && s.pressed]}>
          <ArrowLeft size={24} color={C.ink} />
        </Pressable>
      )}
      <View style={{ flex: 1 }}>
        <H1>{title}</H1>
        {sub ? <Sub style={{ marginTop: 6 }}>{sub}</Sub> : null}
      </View>
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  pad: { paddingHorizontal: 20, paddingTop: 12 },
  bar: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, backgroundColor: C.bg, borderTopWidth: 1, borderTopColor: C.seam, flexDirection: 'row', gap: 12 },
  btn: { minHeight: 56, borderRadius: 999, backgroundColor: C.tulsi, borderWidth: 2, borderColor: C.tulsi, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18 },
  ghost: { backgroundColor: 'transparent' },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.9 },
  opt: { minHeight: 44, paddingHorizontal: 16, borderRadius: 999, borderWidth: 2, borderColor: C.line, backgroundColor: C.bg, flexDirection: 'row', alignItems: 'center', gap: 8 },
  optOn: { borderColor: C.tulsi, backgroundColor: C.tint },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 2, borderRadius: 999, borderWidth: 2, alignSelf: 'flex-start' },
  card: { backgroundColor: C.bg, borderWidth: 1.5, borderColor: C.seam, borderRadius: 24, padding: 20, marginBottom: 16 },
  tag: { alignSelf: 'flex-start', backgroundColor: C.tint, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 5 },
  hd: { flexDirection: 'row', gap: 14, alignItems: 'flex-start', marginBottom: 20 },
  bk: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.tint, alignItems: 'center', justifyContent: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});

