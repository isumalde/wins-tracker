import * as WebBrowser from 'expo-web-browser';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type UrlButtonProps = {
  url: string;
  label?: string;
};

export function UrlButton({ url, label = 'Open notes' }: UrlButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={() => {
        void WebBrowser.openBrowserAsync(url);
      }}
      hitSlop={6}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: theme.backgroundSelected, opacity: pressed ? 0.7 : 1 },
      ]}>
      <View style={[styles.icon, { backgroundColor: theme.accent }]} />
      <ThemedText style={styles.label} themeColor="text">
        {label}
      </ThemedText>
      <ThemedText style={styles.arrow} themeColor="textSecondary">
        ↗
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: 6,
    paddingHorizontal: Spacing.two,
    borderRadius: Radius.md,
    alignSelf: 'flex-start',
  },
  icon: {
    width: 6,
    height: 6,
    borderRadius: Radius.pill,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 13,
  },
});
