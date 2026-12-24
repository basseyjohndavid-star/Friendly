import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

import { register } from "../../lib/api";
import type { RegisterPayload } from "../../lib/api";

const purposes = [
  "Just Talk",
  "Make Friends",
  "Deep Conversation",
  "Entertainment",
  "Need someone to listen",
  "Nigerian Lounge",
];

type RegisterProps = {
  onRegistered?: () => void;
};

export default function Register({ onRegistered }: RegisterProps) {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [verification, setVerification] = useState(false);
  const [purpose, setPurpose] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setNotice(null);
    if (!displayName.trim() || !email.trim() || !password || !dob.trim()) {
      setNotice("Please fill all required fields.");
      return;
    }

    const payload: RegisterPayload = {
      displayName: displayName.trim(),
      email: email.trim(),
      password,
      dateOfBirth: dob.trim(),
    };

    setSubmitting(true);
    try {
      const response = await register(payload);
      if (response.success === false) {
        setNotice(response.error || response.message || "Registration failed");
        return;
      }
      if (response.token && typeof window !== "undefined") {
        try {
          window.localStorage.setItem("freendly_token", response.token);
        } catch {
          // ignore storage failures
        }
      }
      setNotice("Registration successful! Please verify your email.");
      onRegistered?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setNotice(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brand}>Freendly – Register</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Display name</Text>
        <TextInput
          style={styles.input}
          value={displayName}
          onChangeText={setDisplayName}
          placeholder="Name people can call you"
          placeholderTextColor="#6b7280"
          autoCapitalize="words"
        />

        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor="#6b7280"
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password"
          placeholderTextColor="#6b7280"
          secureTextEntry
          autoCapitalize="none"
        />

        <Text style={styles.label}>Date of birth (DD/MM/YYYY)</Text>
        <TextInput
          style={styles.input}
          value={dob}
          onChangeText={setDob}
          placeholder="dd/mm/yyyy"
          placeholderTextColor="#6b7280"
        />

        <View style={styles.toggleRow}>
          <Switch value={verification} onValueChange={setVerification} />
          <Text style={styles.toggleLabel}>I have completed verification</Text>
        </View>

        <Text style={styles.label}>Choose a conversation purpose</Text>
        <View style={styles.chips}>
          {purposes.map((item) => {
            const selected = purpose === item;
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                onPress={() => setPurpose(item)}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={submitting}
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.submit,
            pressed && styles.submitPressed,
            submitting && styles.submitDisabled,
          ]}
        >
          <Text style={styles.submitText}>{submitting ? "Submitting…" : "Continue"}</Text>
        </Pressable>

        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#111827" },
  content: { paddingBottom: 40 },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#374151",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  brand: { color: "#ffffff", fontSize: 24, fontWeight: "700" },
  form: { width: "100%", maxWidth: 672, alignSelf: "center", padding: 24 },
  label: { color: "#ffffff", fontSize: 14, fontWeight: "500", marginTop: 16, marginBottom: 8 },
  input: {
    backgroundColor: "#1f2937",
    color: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#374151",
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16 },
  toggleLabel: { color: "#d1d5db", fontSize: 14 },
  chips: { flexDirection: "row", flexWrap: "wrap" },
  chip: {
    borderWidth: 1,
    borderColor: "#4b5563",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelected: { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
  chipText: { color: "#d1d5db", fontSize: 14 },
  chipTextSelected: { color: "#ffffff" },
  submit: {
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  submitPressed: { opacity: 0.75 },
  submitDisabled: { opacity: 0.6 },
  submitText: { color: "#ffffff", fontSize: 18, fontWeight: "600" },
  notice: { color: "#fbbf24", marginTop: 16, textAlign: "center" },
});
