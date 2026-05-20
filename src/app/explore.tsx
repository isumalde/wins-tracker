import { useMemo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StatCard } from '@/components/stat-card';
import { TagBar } from '@/components/tag-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTags } from '@/hooks/use-tags';
import { useAllWins } from '@/hooks/use-wins';
import { useTheme } from '@/hooks/use-theme';
import { useRepositoryReady } from '@/lib/repository-context';
import { computeStats } from '@/lib/stats';

export default function StatsScreen() {
  const theme = useTheme();
  const ready = useRepositoryReady();
  const { wins, isLoading } = useAllWins();
  const { tags } = useTags();

  const stats = useMemo(() => computeStats(wins, tags), [wins, tags]);
  const maxTagCount = useMemo(
    () => stats.perTag.reduce((m, s) => Math.max(m, s.count), 0),
    [stats.perTag],
  );

  if (!ready || isLoading) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <ThemedText themeColor="text" style={styles.title}>
            Stats
          </ThemedText>

          <View style={styles.row}>
            <StatCard label="Total wins" value={stats.total} />
            <StatCard
              label="Current streak"
              value={stats.currentStreakWeeks}
              hint={stats.currentStreakWeeks === 1 ? 'week' : 'weeks'}
            />
          </View>

          <View style={styles.row}>
            <StatCard
              label="Longest streak"
              value={stats.longestStreakWeeks}
              hint={stats.longestStreakWeeks === 1 ? 'week' : 'weeks'}
            />
            <StatCard label="Tags" value={tags.length} />
          </View>

          <View
            style={[
              styles.section,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <ThemedText themeColor="text" style={styles.sectionTitle}>
              By tag
            </ThemedText>
            {stats.perTag.length === 0 ? (
              <ThemedText themeColor="textSecondary" style={styles.empty}>
                No tags yet.
              </ThemedText>
            ) : (
              <View style={styles.bars}>
                {stats.perTag.map((s) => (
                  <TagBar key={s.tag.id} tag={s.tag} count={s.count} max={maxTagCount} />
                ))}
              </View>
            )}
          </View>

          {stats.total === 0 ? (
            <ThemedText themeColor="textSecondary" style={styles.hero}>
              Add your first win to start tracking your momentum.
            </ThemedText>
          ) : (
            <ThemedText themeColor="textSecondary" style={styles.hero}>
              Keep going — every win counts.
            </ThemedText>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingBottom: BottomTabInset,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: 120,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 36,
    marginBottom: Spacing.one,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  section: {
    padding: Spacing.three,
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  bars: {
    gap: Spacing.two,
  },
  empty: {
    fontSize: 14,
  },
  hero: {
    fontSize: 14,
    textAlign: 'center',
    paddingTop: Spacing.three,
  },
});
