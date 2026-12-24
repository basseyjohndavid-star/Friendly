import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type QueueProps = {
  onJoinCall?: () => void;
};

export default function Queue({ onJoinCall }: QueueProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>You're in the queue</Text>
        <Text style={styles.subtitle}>
          We're finding someone who matches your vibe. Hang tight — this usually takes less than a minute.
        </Text>
        <View style={styles.dot} />
        <Text style={styles.status}>Waiting for a match…</Text>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={onJoinCall}
        >
          <Text style={styles.buttonText}>Join voice room</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0c1e",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#17132B",
    borderRadius: 32,
    padding: 32,
    borderWidth: 1,
    borderColor: "#4A4270",
  },
  title: {
    color: "#F3F0FF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  subtitle: {
    color: "#A79FCB",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#7C5CFF",
    alignSelf: "center",
    marginBottom: 12,
  },
  status: {
    color: "#F3F0FF",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#7C5CFF",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonPressed: { opacity: 0.78 },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
