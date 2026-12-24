import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Sunset Boulevard");
applyTheme(theme);

export default function AuthScreen({ route, navigation }: { route: any; navigation: any }) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [mode, setMode] = React.useState<"login" | "register">("login"); // "login" | "register"

  const toggleMode = () => setMode(m => (m === "login" ? "register" : "login"));

  const handleSubmit = async () => {
    if (mode === "login") {
      // TODO: call auth login API
      alert("Logging in with " + email);
    } else {
      // TODO: call auth register API
      alert("Registering " + email);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Freendly</Text>
        <Text style={styles.subtitle}>Sign in or create an account</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          placeholder={mode === "login" ? "Email" : "Email"}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="email"
          keyboardType="email"
          style={styles.input}
        />
        <TextInput
          placeholder={mode === "login" ? "Password" : "Password"}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
      </View>

      <View style={styles.buttons}>
        <Pressable title={mode === "login" ? "Log in" : "Create account"} onPress={handleSubmit} style={styles.button} />
        <Pressable title={mode === "login" ? "Create account" : "Log in"} onPress={toggleMode} style={styles.link} />
      </View>

      <View style={styles.divider}>
        <Text style={styles.dividerText}>Or continue with</Text>
      </View>

      <View style={styles.socialButtons}>
        <Pressable style={styles.socialBtn} />
        <Pressable style={styles.socialBtn} />
        <Text style={styles.socialText}>Google</Text>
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
    fontSize: 28,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
  },
  form: {
    padding: 24,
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
    gap: 8,
    marginTop: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "var(--button-bg)",
  },
  link: {
    flex: 1,
    textAlign: "center",
    color: "var(--link-color)",
  },
  divider: {
    height: 1,
    backgroundColor: "var(--border-color)",
    marginVertical: 16,
    position: "relative",
  },
  dividerText: {
    position: "absolute",
    left: 12,
    top: -8,
    backgroundColor: "var(--bg-primary)",
    padding: 0 8,
    fontSize: 12,
    color: "var(--text-secondary)",
  },
  socialButtons: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
    gap: 12,
  },
  socialBtn: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: "var(--border-color)",
    borderRadius: 8,
    backgroundColor: "var(--button-bg)",
    justifyContent: "center",
    alignItems: "center",
  },
  socialText: {
    fontFamily: "var(--font-body)",
    color: "var(--text-secondary)",
  },
});
