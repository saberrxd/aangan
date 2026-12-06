import { useLocalSearchParams } from 'expo-router';
import { CaretDown, CaretUp, UsersThree } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CheckChip, useNannyText } from '@/components/NannyCard';
import { Card, Chip, H2, Header, Rows, Screen, Sub, Tag, Txt } from '@/components/ui';
import { nanny, SAYS, stage } from '@/data/nannies';
import { useT } from '@/lib/i18n';
import { C } from '@/lib/theme';

export default function Profile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, L } = useT();
  const x = useNannyText();
  const [open, setOpen] = useState(false);
  const n = nanny(id);
  if (!n) return <Screen><Header title={t('noMatch')} /></Screen>;

  // shortcut: Shortlist and Book a trial day bar arrives with milestone 2 (login, shortlist)
  return (
    <Screen>
      <Header title={n.name} sub={`${x.area(n)}. ${t('yrs', { n: n.yrs })}`} />
      <View style={{ marginTop: -6, marginBottom: 14 }}><Tag label={t('sample')} /></View>

      <Card>
        <H2>{t('wechecked')}</H2>
        {n.checks.map((c) => (
          <View key={c[0]} style={st.ck}>
            <Txt style={{ flex: 1 }}>{t('ck_' + c[0])}</Txt>
            <CheckChip c={c} />
          </View>
        ))}
      </Card>

      <Card>
        <H2>{t('famSay')}</H2>
        {n.says.length ? (
          <>
            <Sub style={{ marginBottom: 6 }}>{t('calledNote')}</Sub>
            {n.says.map(([k, count], i) => {
              const row = (
                <>
                  <Txt style={{ width: '100%' }}>{L(SAYS[k])}</Txt>
                  <View style={st.stg} accessible accessibilityLabel={t('st_' + stage(count))}>
                    {[1, 2, 3].map((d) => <View key={d} style={[st.dot, d <= stage(count) && { backgroundColor: C.haldi, borderColor: C.haldi }]} />)}
                  </View>
                  <Chip kind="f" icon={UsersThree} label={count === 1 ? t('fam1') : t('fam', { n: count })} />
                </>
              );
              // only the first report has a family quote to open
              return i === 0 && n.quote ? (
                <View key={k}>
                  <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={st.say}>
                    {row}
                    <View style={{ marginLeft: 'auto' }}>{open ? <CaretUp size={20} color={C.tulsi} /> : <CaretDown size={20} color={C.tulsi} />}</View>
                  </Pressable>
                  {open && (
                    <View style={st.quote}>
                      <Txt>{L(n.quote)}</Txt>
                      {n.qwho && <Sub style={{ marginTop: 6 }}>{L(n.qwho)}</Sub>}
                    </View>
                  )}
                </View>
              ) : (
                <View key={k} style={st.say}>{row}</View>
              );
            })}
          </>
        ) : (
          <Sub>{t('noReports')}</Sub>
        )}
      </Card>

      <Card>
        <H2>{t('work')}</H2>
        <Rows
          rows={[
            [t('exp'), t('yrs', { n: n.yrs })],
            [t('prevFam'), String(n.fams)],
            [t('ages'), n.nb ? t('nb') : t('older')],
            [t('work'), t(n.mode)],
            [t('langs'), x.langs(n)],
            [t('salary'), x.salary(n)],
          ]}
        />
      </Card>

      <Card>
        <H2>{t('inWords')}</H2>
        <Txt>{L(n.bio)}</Txt>
      </Card>
    </Screen>
  );
}

const st = StyleSheet.create({
  ck: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, flexWrap: 'wrap' },
  say: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: C.seam },
  stg: { flexDirection: 'row', gap: 4 },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: C.line },
  quote: { backgroundColor: C.tint, borderRadius: 16, padding: 16, marginBottom: 8 },
});
