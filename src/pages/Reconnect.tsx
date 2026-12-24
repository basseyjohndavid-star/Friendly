import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Botanical Garden");
applyTheme(theme);

export default function ReconnectPrompt({ onAccept, onDecline }: { onAccept: () => void; onDecline: () => void }) {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Reconnect?</Text>
        <Text style={styles.subtitle}>
          Would you like to reconnect with the person you just chatted with?
        </Text>

        <View style={styles.buttons}>
          <Pressable title="Yes, reconnect" onPress={onAccept} style={styles.primary} />
          <Pressable title="No, thanks" onPress={() => navigation.goBack()} style={styles.secondary} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "var(--bg-primary)",
    color: "var(--text-primary)",
  },
  content: {
    padding: 24,
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
    marginBottom: 24,
  },
  buttons: {
    flexDirection: "row",
    gap: 8,
  },
  primary: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--primary-bg)",
    borderRadius: 8,
  },
  secondary: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
