/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0B0B0F',
    background: '#F6F6F8',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E8E9EE',
    textSecondary: '#60646C',
    border: '#E2E3E8',
    accent: '#3C82F6',
  },
  dark: {
    text: '#F5F5F7',
    background: '#0B0B0F',
    backgroundElement: '#16171B',
    backgroundSelected: '#23252B',
    textSecondary: '#9CA0A8',
    border: '#23252B',
    accent: '#7DA9FF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const TagPalette = {
  learning: '#7DA9FF',
  work: '#F2B66D',
  personal: '#9CD08F',
  spare1: '#E08FB4',
  spare2: '#C39CE7',
  spare3: '#6FCFC7',
} as const;

export type TagColorKey = keyof typeof TagPalette;
export const TagPaletteOrder: TagColorKey[] = [
  'learning',
  'work',
  'personal',
  'spare1',
  'spare2',
  'spare3',
];
