import React from "react";
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Tech Innovation");
applyTheme(theme);

interface PurposeOption {
  key: string;
  label: string;
  description?: string;
}

export default function PurposeSelection({ onSelect }: { onSelect: (purpose: string) => void }) {
  const navigation = useNavigation();

  const purposes: PurposeOption[] = [
    { key: "casual", label: "Casual chat", description: "Relaxed conversation, no commitments" },
    { key: "language", label: "Language practice", description: "Practice a foreign language" },
    { key: "interest", label: "Interest‑based", description: "Connect over shared hobbies" },
    { key: "random", label: "Random match", description: "Let the system choose for you" },
  ];

  const handlePress = (purpose: string) => {
    onSelect(purpose);
    navigation.navigate("Queue");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tell us your purpose</Text>
        <Text style={styles.subtitle}>This helps match you with compatible people.</Text>
      </View>

      <FlatList
        data={purposes}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.option}
            onPress={() => handlePress(item.key)}
            activeOpacity={0.8}
          >
            <Text style={styles.optionText}>{item.label}</Text>
            <Text style={styles.optionDesc}>{item.description ?? ""}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.key}
      />

      <View style={styles.footer}>
        <Pressable title="Skip (continue with random)" onPress={() => handlePress("random")} style={styles.skipBtn} />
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
  header: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "var(--border-color)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: 24,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
    marginBottom: 24,
  },
  option: {
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  optionText: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--text-primary)",
  },
  optionDesc: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
    marginLeft: 8,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: "var(--border-color)",
  },
  skipBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
