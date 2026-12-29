import { StyleSheet, Text, View } from "react-native";

import { Button, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

export default function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const colors = useThemeColors();

  return (
    <Screen scroll={false}>
      <View style={styles.center}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.primary }]}>
          freendly
        </Text>
        <Text style={[styles.subtitle, { color: colors.foreground }]}>No faces. Just conversations.</Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          Get matched with someone who wants to talk about the same things you do, by text or voice.
        </Text>
      </View>
      <Button label="Get started" onPress={onGetStarted} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", gap: space.item },
  title: { fontSize: 44, fontWeight: "800", letterSpacing: -1 },
  subtitle: { fontSize: 22, fontWeight: "600", lineHeight: 28 },
  body: { fontSize: 16, lineHeight: 24 },
});
