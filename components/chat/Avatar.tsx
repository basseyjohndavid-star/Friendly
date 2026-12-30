import { StyleSheet, Text, View } from "react-native";

// Initials only: the product has no photos. All shades keep white text above 4.5:1.
const SHADES = ["#541897", "#7a2e8e", "#3b3f9f", "#8a2a63", "#35126c", "#5c27a1"];

export function shadeFor(name: string) {
  return SHADES[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % SHADES.length];
}

export default function Avatar({ name, size = 48 }: { name: string; size?: number }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?";
  return (
    <View
      aria-hidden
      style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: shadeFor(name) }]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.36 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center" },
  initials: { color: "#ffffff", fontWeight: "700" },
});
