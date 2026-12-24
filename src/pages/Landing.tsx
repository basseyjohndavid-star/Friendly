import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Ocean Depths");
applyTheme(theme);

export default function LandingPage() {
  const navigation = useNavigation();

  const goToSignUp = () => navigation.navigate("Signup");
  const goToLogin = () => navigation.navigate("Login");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoArea}>
        <Text style={styles.title}>Freendly</Text>
        <Text style={styles.subtitle}>No faces. Just conversations.</Text>
      </View>

      <View style={styles.ctaButtons}>
        <Pressable title="Sign up" onPress={goToSignUp} style={styles.button} />
        <Pressable title="Log in" onPress={goToLogin} style={styles.button} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "var(--bg-primary)",
    color: "var(--text-primary)",
    justifyContent: "center",
    alignItems: "center",
  },
  logoArea: {
    marginBottom: 40,
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
  },
  ctaButtons: {
    flexDirection: "row",
    gap: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
