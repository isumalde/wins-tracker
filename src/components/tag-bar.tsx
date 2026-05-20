import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Tag } from '@/lib/repository';

export type TagBarProps = {
  tag: Tag;
  count: number;
  max: number;
};

export function TagBar({ tag, count, max }: TagBarProps) {
  const theme = useTheme();
  const pct = max > 0 ? Math.max(count / max, 0) : 0;

  return (
    <View style={styles.row}>
      <View style={styles.head}>
        <View style={[styles.dot, { backgroundColor: tag.color }]} />
        <ThemedText themeColor="text" style={styles.name}>
          {tag.name}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.count}>
          {count}
        </ThemedText>
      </View>
      <View style={[styles.track, { backgroundColor: theme.backgroundElement }]}>
        <View
          style={[
            styles.fill,
            { backgroundColor: tag.color, width: `${Math.round(pct * 100)}%` },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 6,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: Radius.pill,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  count: {
    fontSize: 13,
    fontWeight: '600',
  },
  track: {
    height: 8,
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.pill,
  },
});
