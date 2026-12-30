import { StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../lib/theme";

export default function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  const colors = useThemeColors();

  return (
    <View style={styles.row} accessibilityLabel="freendly">
      <View style={[styles.mark, { backgroundColor: onDark ? "#23c5d5" : "#9670ce" }]}>
        <View style={styles.markCenter} />
      </View>
      <Text style={[styles.name, { color: onDark ? "#ffffff" : colors.primary }]}>freendly</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  mark: { width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  markCenter: { width: 15, height: 15, borderRadius: 8, backgroundColor: "#35126c" },
  name: { fontSize: 23, lineHeight: 30, fontWeight: "700", letterSpacing: -0.5 },
});
