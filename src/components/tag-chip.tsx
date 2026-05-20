import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Tag } from '@/lib/repository';

type Size = 'sm' | 'md';

export type TagChipProps = {
  tag: Tag;
  selected?: boolean;
  size?: Size;
  onPress?: () => void;
  style?: ViewStyle;
};

export function TagChip({ tag, selected, size = 'sm', onPress, style }: TagChipProps) {
  const theme = useTheme();
  const padV = size === 'sm' ? 4 : 6;
  const padH = size === 'sm' ? 10 : 14;
  const fontSize = size === 'sm' ? 12 : 14;

  const content = (
    <View
      style={[
        styles.chip,
        {
          paddingVertical: padV,
          paddingHorizontal: padH,
          backgroundColor: selected ? tag.color : `${tag.color}22`,
          borderColor: tag.color,
          borderWidth: selected ? 0 : StyleSheet.hairlineWidth,
        },
        style,
      ]}>
      <View style={[styles.dot, { backgroundColor: tag.color, opacity: selected ? 0 : 1 }]} />
      <ThemedText
        style={{
          fontSize,
          fontWeight: '600',
          color: selected ? '#0B0B0F' : theme.text,
        }}>
        {tag.name}
      </ThemedText>
    </View>
  );

  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} hitSlop={6} style={({ pressed }) => pressed && { opacity: 0.7 }}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: Radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: Radius.pill,
  },
});
