import { Pressable, StyleSheet, View } from 'react-native';

import { TagChip } from '@/components/tag-chip';
import { ThemedText } from '@/components/themed-text';
import { UrlButton } from '@/components/url-button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatWinDate } from '@/lib/periods';
import type { Tag, Win } from '@/lib/repository';

export type WinCardProps = {
  win: Win;
  tag: Tag | undefined;
  onPress?: () => void;
  onLongPress?: () => void;
};

export function WinCard({ win, tag, onPress, onLongPress }: WinCardProps) {
  const theme = useTheme();
  const dateLabel = formatWinDate(new Date(win.date));

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={400}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <View style={[styles.accent, { backgroundColor: tag?.color ?? theme.textSecondary }]} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          {tag ? <TagChip tag={tag} /> : null}
          <ThemedText style={styles.date} themeColor="textSecondary">
            {dateLabel}
          </ThemedText>
        </View>

        <ThemedText style={styles.title} themeColor="text">
          {win.title}
        </ThemedText>

        {win.description ? (
          <ThemedText style={styles.description} themeColor="textSecondary">
            {win.description}
          </ThemedText>
        ) : null}

        {win.url ? <UrlButton url={win.url} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  accent: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
  },
});
