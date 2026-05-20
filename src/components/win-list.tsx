import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';

import { WinCard } from '@/components/win-card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { Tag, Win } from '@/lib/repository';

export type WinListProps = {
  wins: Win[];
  tagsById: Record<string, Tag>;
  onPressWin?: (win: Win) => void;
  onLongPressWin?: (win: Win) => void;
  emptyMessage?: string;
  ListHeaderComponent?: React.ComponentProps<typeof FlatList<Win>>['ListHeaderComponent'];
};

export function WinList({
  wins,
  tagsById,
  onPressWin,
  onLongPressWin,
  emptyMessage = 'No wins here yet — add one.',
  ListHeaderComponent,
}: WinListProps) {
  const renderItem: ListRenderItem<Win> = ({ item }) => (
    <WinCard
      win={item}
      tag={tagsById[item.tagId]}
      onPress={onPressWin ? () => onPressWin(item) : undefined}
      onLongPress={onLongPressWin ? () => onLongPressWin(item) : undefined}
    />
  );

  return (
    <FlatList
      data={wins}
      keyExtractor={(w) => w.id}
      renderItem={renderItem}
      ListHeaderComponent={ListHeaderComponent}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
      contentContainerStyle={styles.content}
      ListEmptyComponent={
        <View style={styles.empty}>
          <ThemedText themeColor="textSecondary" style={styles.emptyText}>
            {emptyMessage}
          </ThemedText>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.three,
    paddingBottom: 120,
    gap: Spacing.two,
  },
  sep: {
    height: Spacing.two,
  },
  empty: {
    paddingVertical: Spacing.six,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
});
