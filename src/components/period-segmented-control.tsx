import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { PeriodKind } from '@/lib/periods';

const OPTIONS: { value: PeriodKind; label: string }[] = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
];

export type PeriodSegmentedControlProps = {
  value: PeriodKind;
  onChange: (kind: PeriodKind) => void;
};

export function PeriodSegmentedControl({ value, onChange }: PeriodSegmentedControlProps) {
  const theme = useTheme();
  return (
    <View style={[styles.row, { backgroundColor: theme.backgroundElement }]}>
      {OPTIONS.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={({ pressed }) => [
              styles.btn,
              selected && { backgroundColor: theme.backgroundSelected },
              pressed && { opacity: 0.8 },
            ]}>
            <ThemedText
              themeColor={selected ? 'text' : 'textSecondary'}
              style={styles.label}>
              {opt.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderRadius: Radius.pill,
    padding: 4,
    gap: 2,
  },
  btn: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: Spacing.two,
    borderRadius: Radius.pill,
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
});
