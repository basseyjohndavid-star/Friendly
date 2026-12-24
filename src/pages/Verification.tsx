import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Golden Hour");
applyTheme(theme);

export default function VerificationHandoff({ onContinue }: { onContinue: () => void }) {
  const navigation = useNavigation();
  const [consent, setConsent] = React.useState(false);

  const handleContinue = () => {
    if (!consent) {
      alert("Please accept the verification consent");
      return;
    }
    // TODO: launch verification provider (facial/NIN)
    onContinue();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Identity verification</Text>
        <Text style={styles.subtitle}>
          We need to verify your identity to keep the platform safe. Please read and consent.
        </Text>

        <View style={styles.consent}>
          <Text style={styles.consentText}>
            I consent to the facial and NIN verification process described in the privacy policy.
          </Text>
          <Pressable title="I Agree" onPress={() => setConsent(true)} style={styles.agreeButton} />
        </View>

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
  consent: {
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  consentText: {
    fontFamily: "var(--font-body)",
    color: "var(--text-primary)",
  },
  agreeButton: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "var(--button-bg)",
    borderRadius: 4,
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
