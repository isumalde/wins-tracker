import { Pressable, StyleSheet, type PressableProps, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'solid' | 'ghost';

export type IconButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: Variant;
  size?: number;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function IconButton({
  label,
  variant = 'ghost',
  size = 36,
  style,
  accessibilityLabel,
  ...rest
}: IconButtonProps) {
  const theme = useTheme();
  const bg = variant === 'solid' ? theme.accent : theme.backgroundElement;
  const fg = variant === 'solid' ? '#0B0B0F' : theme.text;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        { width: size, height: size, backgroundColor: bg, opacity: pressed ? 0.7 : 1 },
        style,
      ]}
      {...rest}>
      <ThemedText style={[styles.label, { color: fg }]}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.two,
  },
  label: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '600',
  },
});
