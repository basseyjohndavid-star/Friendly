import React from "react";
import { SafeAreaView, View, Text, Pressable, TextInput, StyleSheet, Image, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Modern Minimalist");
applyTheme(theme);

export default function UsernameAvatar({ onContinue }: { onContinue: (username: string) => void }) {
  const navigation = useNavigation();
  const [username, setUsername] = React.useState("");
  const [avatar, setAvatar] = React.useState<string | null>(null);

  const generateAvatar = (name: string) => {
    // simple initials avatar as placeholder
    const initials = name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase();
    return (
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
    );
  };

  const handleContinue = () => {
    if (!username.trim()) {
      alert("Please enter a username");
      return;
    }
    setAvatar(generateAvatar(username));
    onContinue(username);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pick a username</Text>
        <Text style={styles.subtitle}>This will be your pseudonymous identity.</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          style={styles.input}
        />
        {avatar && <Image source={{ uri: avatar }} style={styles.avatar} />}
      </View>

      <View style={styles.buttons}>
        <Pressable title="Cancel" onPress={() => navigation.goBack()} style={styles.button} />
        <Pressable title="Continue" onPress={handleContinue} style={styles.primary} />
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
  avatarContainer: {
    alignItems: "center",
    marginVertical: 12,
  },
  avatarText: {
    fontFamily: "var(--font-display)",
    fontSize: 48,
    color: "var(--avatar-fg)",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "var(--avatar-bg)",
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
