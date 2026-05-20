import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconButton } from '@/components/icon-button';
import { PeriodNavigator } from '@/components/period-navigator';
import { PeriodSegmentedControl } from '@/components/period-segmented-control';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WinFormModal } from '@/components/win-form-modal';
import { WinList } from '@/components/win-list';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { usePeriod } from '@/hooks/use-period';
import { useTags } from '@/hooks/use-tags';
import { useWins } from '@/hooks/use-wins';
import { useRepositoryReady } from '@/lib/repository-context';
import type { Win } from '@/lib/repository';

export default function WinsScreen() {
  const ready = useRepositoryReady();
  const { kind, setKind, range, next, prev } = usePeriod('week');
  const { wins, isLoading } = useWins(range);
  const { tagsById } = useTags();

  const [formVisible, setFormVisible] = useState(false);
  const [editingWin, setEditingWin] = useState<Win | null>(null);

  function openCreate() {
    setEditingWin(null);
    setFormVisible(true);
  }

  function openEdit(win: Win) {
    setEditingWin(win);
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
    setEditingWin(null);
  }

  const showSpinner = !ready || isLoading;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <ThemedText themeColor="text" style={styles.title}>
              Wins
            </ThemedText>
            <IconButton label="+" variant="solid" onPress={openCreate} accessibilityLabel="Add win" />
          </View>

          <PeriodSegmentedControl value={kind} onChange={setKind} />
          <PeriodNavigator label={range.label} onPrev={prev} onNext={next} />
        </View>

        {showSpinner ? (
          <View style={styles.spinner}>
            <ActivityIndicator />
          </View>
        ) : (
          <WinList
            wins={wins}
            tagsById={tagsById}
            onPressWin={openEdit}
            onLongPressWin={openEdit}
            emptyMessage={
              kind === 'week'
                ? 'No wins this week — tap + to add one.'
                : kind === 'month'
                ? 'No wins this month yet.'
                : 'No wins this year yet.'
            }
          />
        )}
      </SafeAreaView>

      <WinFormModal visible={formVisible} editingWin={editingWin} onClose={closeForm} />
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
  header: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.three,
    gap: Spacing.three,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 36,
  },
  spinner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
