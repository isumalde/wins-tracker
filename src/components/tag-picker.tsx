import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { TagChip } from '@/components/tag-chip';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, TagPalette, TagPaletteOrder } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { NewTag, Tag } from '@/lib/repository';

export type TagPickerProps = {
  tags: Tag[];
  selectedTagId: string | null;
  onSelect: (tagId: string) => void;
  onCreateTag: (input: NewTag) => Promise<Tag>;
};

export function TagPicker({ tags, selectedTagId, onSelect, onCreateTag }: TagPickerProps) {
  const theme = useTheme();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');

  const nextColor = TagPalette[TagPaletteOrder[tags.length % TagPaletteOrder.length]];

  async function submit() {
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      const tag = await onCreateTag({ name: trimmed, color: nextColor });
      onSelect(tag.id);
      setName('');
      setCreating(false);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Could not create tag';
      if (typeof Alert?.alert === 'function') Alert.alert('Tag', msg);
    }
  }

  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {tags.map((t) => (
          <TagChip
            key={t.id}
            tag={t}
            selected={t.id === selectedTagId}
            size="md"
            onPress={() => onSelect(t.id)}
          />
        ))}

        {!creating ? (
          <Pressable
            onPress={() => setCreating(true)}
            style={({ pressed }) => [
              styles.addBtn,
              { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}>
            <ThemedText style={styles.addLabel} themeColor="textSecondary">
              + New tag
            </ThemedText>
          </Pressable>
        ) : null}
      </ScrollView>

      {creating ? (
        <View style={[styles.creator, { backgroundColor: theme.backgroundElement }]}>
          <View style={[styles.colorDot, { backgroundColor: nextColor }]} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Tag name"
            placeholderTextColor={theme.textSecondary}
            style={[styles.input, { color: theme.text }]}
            onSubmitEditing={submit}
            returnKeyType="done"
            autoFocus
          />
          <Pressable
            onPress={() => {
              setCreating(false);
              setName('');
            }}
            hitSlop={6}>
            <ThemedText themeColor="textSecondary" style={styles.actionLabel}>
              Cancel
            </ThemedText>
          </Pressable>
          <Pressable onPress={submit} hitSlop={6} disabled={!name.trim()}>
            <ThemedText
              style={[styles.actionLabel, { color: name.trim() ? theme.accent : theme.textSecondary }]}>
              Add
            </ThemedText>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingVertical: 2,
  },
  addBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: Radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    alignSelf: 'flex-start',
  },
  addLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  creator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    borderRadius: Radius.md,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.pill,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 4,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
