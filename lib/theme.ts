import {
  Appearance,
  DynamicColorIOS,
  Platform,
  StyleSheet,
  useColorScheme,
  type ColorValue,
} from "react-native";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line.
export const hairline = StyleSheet.hairlineWidth;

// Light and dark palettes used by the sign-up screen.
export const palette = {
  light: {
    background: "#ffffff",
    foreground: "#231b2f",
    card: "#ffffff",
    cardForeground: "#231b2f",
    primary: "#541897",
    primaryForeground: "#ffffff",
    secondary: "#f4f0f9",
    secondaryForeground: "#35126c",
    muted: "#f7f5fa",
    mutedForeground: "#696074",
    destructive: "#b73034",
    destructiveForeground: "#ffffff",
    border: "#e3ddeb",
    input: "#f7f5fa",
  },
  dark: {
    background: "#191420",
    foreground: "#f9f6fc",
    card: "#221c2b",
    cardForeground: "#f9f6fc",
    primary: "#bc92eb",
    primaryForeground: "#271836",
    secondary: "#31293d",
    secondaryForeground: "#ffffff",
    muted: "#2b2435",
    mutedForeground: "#beb5ca",
    destructive: "#ff8982",
    destructiveForeground: "#271836",
    border: "#433951",
    input: "#2b2435",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

export function useAppColorScheme(): ColorScheme {
  return useColorScheme() === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform
 * (`DynamicColorIOS` throws on Android).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return Appearance.getColorScheme() === "dark" ? dark : light;
}
