import { router } from 'expo-router';
import * as Ph from 'phosphor-react-native';
import { ArrowRight, CaretDown, HandHeart, MapPin, MagnifyingGlass, type Icon } from 'phosphor-react-native';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { NannyCard } from '@/components/NannyCard';
import { Btn, Card, H1, H2, Opt, Screen, Sub, Txt } from '@/components/ui';
import { SECTIONS, type Section } from '@/data/homeSections';
import { NANNIES, SAYS } from '@/data/nannies';
import { useT } from '@/lib/i18n';
import { areaName } from '@/lib/places';
import { useApp, type Filter } from '@/lib/store';
import { C } from '@/lib/theme';

const icon = (name: string) => (Ph as unknown as Record<string, Icon>)[name] ?? Ph.Dot;
const FILTERS: Filter[] = ['all', 'out', 'in', 'f_infant'];

export default function Home() {
  const { t, L, lang, date } = useT();
  const { area, filter, set } = useApp();
  const { width } = useWindowDimensions();

  const list = NANNIES.filter((n) => filter === 'all' || (filter === 'out' && n.mode !== 'in') || (filter === 'in' && n.mode !== 'out') || (filter === 'f_infant' && n.nb))
    .sort((a, b) => Number(b.pin === area) - Number(a.pin === area));

  // shortcut: only the first-visit banner; journey banners (partner, verdicts, trial, kit) arrive with milestones 2 and 3
  const banner = () => (
    <View style={st.banner}>
      <View style={{ flexDirection: 'row', gap: 14 }}>
        <H2 style={{ flex: 1, color: C.on, fontSize: 23, lineHeight: 28 }}>{t('hwT')}</H2>
        <HandHeart size={56} color={C.on} />
      </View>
      <View style={st.steps}>
        {([['MagnifyingGlass', 'hw1'], ['Users', 'hw2'], ['CalendarCheck', 'hw3'], ['Handshake', 'hw4']] as const).map(([ic, k]) => {
          const I = icon(ic);
          return (
            <View key={k} style={st.step}>
              <I size={24} color={C.on} />
              <Txt w={500} color={C.on} style={{ flex: 1 }}>{t(k)}</Txt>
            </View>
          );
        })}
      </View>
    </View>
  );

  const evidence = () => {
    const n = NANNIES.filter((x) => x.says.length).sort((a, b) => Number(b.pin === area) - Number(a.pin === area) || b.says[0][1] - a.says[0][1])[0];
    const m = NANNIES.find((x) => x.pin === area && x.checks[1][1] === 'v' && x.id !== n.id) ?? NANNIES.find((x) => x.checks[1][1] === 'v')!;
    const [say, count] = n.says[0];
    const poster = (id: string, big: string, body: string, haldi: boolean) => {
      const fg = haldi ? C.ink : C.on;
      return (
        <Pressable accessibilityRole="link" onPress={() => router.push(`/nanny/${id}`)} style={({ pressed }) => [st.poster, { backgroundColor: haldi ? C.haldi : C.tulsi }, pressed && { opacity: 0.9 }]}>
          <Txt w={700} size={34} color={fg} style={{ lineHeight: 38 }}>{big}</Txt>
          <Txt size={15} color={fg}>{body}</Txt>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 'auto' }}>
            <Txt w={600} size={15} color={fg}>{t('seeProfile')}</Txt>
            <ArrowRight size={16} color={fg} />
          </View>
        </Pressable>
      );
    };
    return (
      <View style={st.posters}>
        {poster(n.id, count === 1 ? t('fam1') : t('fam', { n: count }), t('evB', { name: n.name, say: L(SAYS[say]).toLowerCase() }), true)}
        {poster(m.id, date(m.checks[1][2] as [number, number]), t('evP', { name: m.name }), false)}
      </View>
    );
  };

  const nannyList = ({ from, to }: { from: number; to: number }) => (
    <View>
      {from === 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 16 }}>
          {FILTERS.map((f) => <Opt key={f} label={f === 'all' ? t('f_all') : t(f)} on={filter === f} onPress={() => set({ filter: f })} />)}
        </ScrollView>
      )}
      {from === 0 && !list.length ? (
        <Card style={{ alignItems: 'center', gap: 12 }}>
          <MagnifyingGlass size={40} color={C.moss} />
          <Txt>{t('noMatch')}</Txt>
          <Btn ghost label={t('clear')} onPress={() => set({ filter: 'all' })} />
        </Card>
      ) : list.slice(from, to).map((n) => <NannyCard key={n.id} n={n} />)}
    </View>
  );

  const carousel = ({ items }: { items: [string, string][] }) => (
    <ScrollView horizontal snapToInterval={width * 0.8 + 12} decelerationRate="fast" showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, marginBottom: 20 }} contentContainerStyle={{ gap: 12, paddingHorizontal: 20 }}>
      {items.map(([ic, k]) => {
        const I = icon(ic);
        return (
          <View key={k} style={[st.slide, { width: width * 0.8 }]}>
            <I size={30} color={C.tulsi} />
            <Txt w={600} size={18} style={{ marginTop: 8 }}>{t(k + 'T')}</Txt>
            <Txt style={{ marginTop: 4 }}>{t(k + 'B')}</Txt>
          </View>
        );
      })}
    </ScrollView>
  );

  const trust = ({ items }: { items: [string, string][] }) => (
    <Card>
      <H2 style={{ marginBottom: 12 }}>{t('trustT')}</H2>
      <View style={st.grid}>
        {items.map(([ic, k]) => {
          const I = icon(ic);
          return (
            <View key={k} style={st.step}>
              <I size={28} color={C.tulsi} />
              <Txt w={500} style={{ flex: 1 }}>{t(k)}</Txt>
            </View>
          );
        })}
      </View>
    </Card>
  );

  // one component per section type; unknown types render nothing
  const render = (sec: Section) => {
    const p = (sec as { payload?: never }).payload;
    switch (sec.type) {
      case 'banner': return banner();
      case 'evidence': return evidence();
      case 'nanny_list': return nannyList(p!);
      case 'carousel': return carousel(p!);
      case 'trust_strip': return trust(p!);
      default: return null;
    }
  };

  return (
    <Screen>
      <View style={st.top}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('change')} onPress={() => router.push('/location')} style={({ pressed }) => [st.pill, pressed && { opacity: 0.8 }]}>
          <MapPin size={20} color={C.tulsi} weight="fill" />
          <Txt w={600}>{L(areaName(area)!)}</Txt>
          <CaretDown size={16} color={C.ink} />
        </Pressable>
        <View style={st.lsw} accessibilityRole="radiogroup" accessibilityLabel={t('lang')}>
          {(['en', 'hi'] as const).map((l) => (
            <Pressable key={l} accessibilityRole="radio" accessibilityState={{ selected: lang === l }} onPress={() => set({ lang: l })} style={[st.lbtn, lang === l && { backgroundColor: C.tulsi }]}>
              <Txt w={600} color={lang === l ? C.on : C.moss}>{l === 'en' ? 'EN' : 'हि'}</Txt>
            </Pressable>
          ))}
        </View>
      </View>
      <H1 style={{ marginTop: 16, marginBottom: 18 }}>{t('homeT')}</H1>
      {[...SECTIONS].sort((a, b) => a.sort - b.sort).map((sec, i) => <View key={i}>{render(sec)}</View>)}
      <Sub style={{ marginTop: 4 }}>{t('sampleNote')}</Sub>
    </Screen>
  );
}

const st = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 14, borderRadius: 999, backgroundColor: C.tint, flexShrink: 1 },
  lsw: { flexDirection: 'row', backgroundColor: C.tint, borderRadius: 999, padding: 4 },
  lbtn: { minWidth: 48, minHeight: 40, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  banner: { backgroundColor: C.tulsi, borderRadius: 24, padding: 22, marginBottom: 16 },
  steps: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, marginTop: 14 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '50%', paddingRight: 8 },
  posters: { flexDirection: 'row', gap: 12, marginTop: 4, marginBottom: 20 },
  poster: { flex: 1, borderRadius: 20, padding: 16, gap: 8, minHeight: 200 },
  slide: { backgroundColor: C.tint, borderRadius: 20, padding: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
});
