import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Forest Canopy");
applyTheme(theme);

export default function AgeGate({ onContinue }: { onContinue: () => void }) {
  const navigation = useNavigation();
  const [dob, setDob] = React.useState("");

  const handleContinue = () => {
    // TODO: validate DOB, store segment, then navigate
    onContinue();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Age verification</Text>
        <Text style={styles.subtitle}>
          Please enter your date of birth to ensure a safe experience.
        </Text>

        <TextInput
          placeholder="YYYY‑MM‑DD"
          value={dob}
          onChangeText={setDob}
          keyboardType="numeric"
          style={styles.input}
        />

        <View style={styles.buttons}>
          <Pressable title="Cancel" onPress={() => navigation.goBack()} style={styles.button} />
          <Pressable title="Continue" onPress={handleContinue} style={styles.primary} />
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
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "var(--border-color)",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: "var(--input-bg)",
    color: "var(--text-primary)",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 24,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
  primary: {
    backgroundColor: "var(--primary-bg)",
  },
});
