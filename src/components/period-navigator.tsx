import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type PeriodNavigatorProps = {
  label: string;
  onPrev: () => void;
  onNext: () => void;
};

export function PeriodNavigator({ label, onPrev, onNext }: PeriodNavigatorProps) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPrev}
        accessibilityLabel="Previous period"
        hitSlop={10}
        style={({ pressed }) => [
          styles.arrowBtn,
          { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.7 : 1 },
        ]}>
        <ThemedText style={styles.arrow} themeColor="text">
          ‹
        </ThemedText>
      </Pressable>

      <ThemedText style={styles.label} themeColor="text">
        {label}
      </ThemedText>

      <Pressable
        onPress={onNext}
        accessibilityLabel="Next period"
        hitSlop={10}
        style={({ pressed }) => [
          styles.arrowBtn,
          { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.7 : 1 },
        ]}>
        <ThemedText style={styles.arrow} themeColor="text">
          ›
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  arrowBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    fontSize: 20,
    lineHeight: 22,
    fontWeight: '600',
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
});
