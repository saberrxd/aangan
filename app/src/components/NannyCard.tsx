import { router } from 'expo-router';
import { Check, HourglassMedium, Phone } from 'phosphor-react-native';
import { View } from 'react-native';

import { LANGS, type Check as CheckT, type Nanny } from '@/data/nannies';
import { inr, useT } from '@/lib/i18n';
import { areaName } from '@/lib/places';
import { C } from '@/lib/theme';
import { Btn, Card, Chip, Rows, Sub, Tag, Txt } from './ui';

export function Avatar({ n, size = 64 }: { n: Nanny; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: C.tint, alignItems: 'center', justifyContent: 'center' }} importantForAccessibility="no">
      <Txt w={700} size={size / 3} color={C.tulsi}>{n.ini}</Txt>
    </View>
  );
}

/** Verified (Tulsi fill), trained (Tulsi fill), references (Haldi outline), in progress (Tulsi outline). */
export function CheckChip({ c }: { c: CheckT }) {
  const { t, date } = useT();
  const [, st, d] = c;
  if (st === 'v') return <Chip kind="v" icon={Check} label={t('verified', { d: date(d as [number, number]) })} />;
  if (st === 't') return <Chip kind="v" icon={Check} label={t('trained', { d: date(d as [number, number]) })} />;
  if (st === 'r') return <Chip kind="r" icon={Phone} label={t('refs', { n: d as number })} />;
  return <Chip kind="o" icon={HourglassMedium} label={t('inprog')} />;
}

export function useNannyText() {
  const { t, L } = useT();
  return {
    langs: (n: Nanny) => n.langs.map((k) => L(LANGS[k])).join(', '),
    salary: (n: Nanny) => t('rng', { a: inr(n.sal[0]), b: inr(n.sal[1]) }),
    area: (n: Nanny) => L(areaName(n.pin)!),
  };
}

export function NannyCard({ n }: { n: Nanny }) {
  const { t } = useT();
  const x = useNannyText();
  const open = () => router.push(`/nanny/${n.id}`);
  return (
    <Card>
      <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
        <Avatar n={n} />
        <View style={{ flex: 1 }}>
          <Txt w={600} size={20} onPress={open} accessibilityRole="link">{n.name}</Txt>
          <Sub>{x.area(n)}</Sub>
        </View>
      </View>
      <View style={{ marginTop: 12 }}><Tag label={t('sample')} /></View>
      <Rows
        style={{ marginTop: 10, marginBottom: 14 }}
        rows={[
          [t('checks'), n.checks.filter((c) => c[1] !== 'p').map((c) => t('s_' + c[0])).join(', ')],
          [t('exp'), t('yrs', { n: n.yrs })],
          [t('langs'), x.langs(n)],
          [t('salary'), x.salary(n)],
          [t('work'), t(n.mode)],
        ]}
      />
      <Btn ghost label={t('seeProfile')} onPress={open} />
    </Card>
  );
}
