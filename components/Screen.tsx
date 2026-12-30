import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../lib/theme";
import AppHeader from "./AppHeader";

/** A header over a scrolling, centred column. */
export default function Screen({ title, onBack, children }: { title: string; onBack?: () => void; children: ReactNode }) {
  const colors = useThemeColors();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title={title} onBack={onBack} />
      <ScrollView contentContainerStyle={styles.column}>{children}</ScrollView>
    </View>
  );
}

export function Button({ label, onPress, quiet }: { label: string; onPress: () => void; quiet?: boolean }) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: quiet ? colors.secondary : colors.primary, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, { color: quiet ? colors.secondaryForeground : colors.primaryForeground }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** The loading, empty and failure states every list needs. */
export function State({ loading, title, text, action }: { loading?: boolean; title?: string; text?: string; action?: ReactNode }) {
  const colors = useThemeColors();
  return (
    <View style={styles.state}>
      {loading ? <ActivityIndicator accessibilityLabel="Loading" color={colors.primary} /> : null}
      {title ? <Text style={[styles.stateTitle, { color: colors.foreground }]}>{title}</Text> : null}
      {text ? <Text style={[styles.stateText, { color: colors.mutedForeground }]}>{text}</Text> : null}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0 },
  column: { width: "100%", maxWidth: 720, alignSelf: "center", flexGrow: 1 },
  button: { borderRadius: 8, paddingHorizontal: 24, paddingVertical: 14, alignItems: "center" },
  buttonText: { fontSize: 16, fontWeight: "600" },
  state: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 12 },
  stateTitle: { fontSize: 20, fontWeight: "700", textAlign: "center" },
  stateText: { fontSize: 15, lineHeight: 22, textAlign: "center", maxWidth: 360 },
});
