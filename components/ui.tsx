import { useState, type ReactNode } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { space, useThemeColors } from "../lib/theme";

const webInputReset = Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : undefined;

export function Screen({
  children,
  scroll = true,
  footer,
}: {
  children: ReactNode;
  scroll?: boolean;
  footer?: ReactNode;
}) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const padding = {
    paddingTop: insets.top + space.margin,
    paddingBottom: (footer ? 0 : insets.bottom) + space.margin,
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.content, padding]} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.fill, padding]}>{children}</View>
      )}
      {footer ? (
        <View
          style={[
            styles.footer,
            { borderTopColor: colors.border, backgroundColor: colors.background, paddingBottom: insets.bottom + space.item },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </View>
  );
}

export function Header({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack?: () => void }) {
  const colors = useThemeColors();
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.back} hitSlop={8}>
          <Text style={[styles.backText, { color: colors.primary }]}>{"‹ Back"}</Text>
        </Pressable>
      ) : null}
      <Text accessibilityRole="header" style={[styles.title, { color: colors.foreground }]}>
        {title}
      </Text>
      {subtitle ? <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text> : null}
    </View>
  );
}

type ButtonVariant = "primary" | "secondary" | "destructive" | "ghost";

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  style,
  accessibilityHint,
}: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
}) {
  const colors = useThemeColors();
  const palette: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
    primary: { bg: colors.primary, fg: colors.primaryForeground, border: colors.primary },
    secondary: { bg: colors.secondary, fg: colors.secondaryForeground, border: colors.secondary },
    destructive: { bg: colors.destructive, fg: colors.destructiveForeground, border: colors.destructive },
    ghost: { bg: "transparent", fg: colors.primary, border: colors.border },
  };
  const tone = palette[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={accessibilityHint}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: tone.bg, borderColor: tone.border, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        style,
      ]}
    >
      <Text style={[styles.buttonText, { color: tone.fg }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  label,
  error,
  hint,
  multiline,
  ...inputProps
}: { label: string; error?: string | null; hint?: string } & TextInputProps) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.mutedForeground}
        selectionColor={colors.primary}
        multiline={multiline}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...inputProps}
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          {
            color: colors.foreground,
            backgroundColor: colors.input,
            borderColor: error ? colors.destructive : focused ? colors.primary : colors.border,
          },
          webInputReset,
        ]}
      />
      {error ? (
        <Text accessibilityRole="alert" style={[styles.helper, { color: colors.destructive }]}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={[styles.helper, { color: colors.mutedForeground }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const colors = useThemeColors();
  return <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, style]}>{children}</View>;
}

export function Notice({ text, tone = "info" }: { text: string; tone?: "info" | "error" | "success" }) {
  const colors = useThemeColors();
  const color = tone === "error" ? colors.destructive : tone === "success" ? colors.primary : colors.mutedForeground;
  return (
    <Text accessibilityLiveRegion="polite" style={[styles.notice, { color }]}>
      {text}
    </Text>
  );
}

export function Avatar({ name, size = 72 }: { name: string; size?: number }) {
  const colors = useThemeColors();
  const initials =
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?";
  return (
    <View
      accessibilityLabel={`Avatar for ${name || "you"}`}
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.secondary }]}
    >
      <Text style={{ color: colors.secondaryForeground, fontSize: size * 0.38, fontWeight: "700" }}>{initials}</Text>
    </View>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: Platform.OS === "web" ? ("100%" as any) : undefined },
  fill: { flex: 1 },
  content: { width: "100%", maxWidth: 560, alignSelf: "center", paddingHorizontal: space.margin, gap: space.margin },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: space.item,
    paddingHorizontal: space.margin,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
  header: { gap: space.stack },
  back: { alignSelf: "flex-start", paddingVertical: space.inline },
  backText: { fontSize: 16, fontWeight: "600" },
  title: { fontSize: 28, fontWeight: "700", lineHeight: 34 },
  subtitle: { fontSize: 16, lineHeight: 23 },
  button: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: space.margin,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: 16, fontWeight: "600" },
  field: { gap: space.stack },
  label: { fontSize: 14, fontWeight: "600" },
  input: { minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: space.inset, fontSize: 16 },
  inputMultiline: { minHeight: 112, paddingTop: space.item, textAlignVertical: "top" },
  helper: { fontSize: 14, lineHeight: 20 },
  card: { borderWidth: 1, borderRadius: 16, padding: space.inset, gap: space.stack },
  notice: { fontSize: 14, lineHeight: 20, textAlign: "center" },
  avatar: { alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", gap: space.item, alignItems: "center" },
});
