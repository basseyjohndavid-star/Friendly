import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type LandingProps = {
  onGetStarted?: () => void;
};

export default function Landing({ onGetStarted }: LandingProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>Freendly</Text>
      </View>

      <View style={styles.main}>
        <Text style={styles.heading}>
          A calm, welcoming place to meet people through conversation — without making appearance the price of entry.
        </Text>
        <Text style={styles.body}>
          We're built for Nigeria-first connection, pseudonymous by default, and safety-first at every step.
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={onGetStarted}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827" },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#374151",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  brand: { color: "#ffffff", fontSize: 28, fontWeight: "700" },
  main: { width: "100%", maxWidth: 672, alignSelf: "center", padding: 24 },
  heading: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 32,
    marginBottom: 16,
  },
  body: { color: "#9ca3af", fontSize: 16, lineHeight: 24, marginBottom: 24 },
  button: {
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    alignSelf: "flex-start",
  },
  buttonPressed: { opacity: 0.75 },
  buttonText: { color: "#ffffff", fontSize: 18, fontWeight: "600" },
});
