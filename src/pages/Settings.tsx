import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, Switch, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Ocean Depths");
applyTheme(theme);

export default function SettingsScreen({ navigation }: { navigation: any }) {
  const [notifications, setNotifications] = React.useState(true);
  const [privacyMode, setPrivacyMode] = React.useState("public"); // "public" | "private"

  const handleDeleteAccount = async () => {
    // TODO: show confirmation, then call deletion API
    const confirmed = confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (confirmed) {
      alert("Deleting account…");
      // navigation.navigate("DeleteConfirmation");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          thumbColorAndroid="#111827"
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Privacy mode</Text>
        <TouchableOpacity style={styles.privacyToggle}>
          <Text style={styles.privacyText}>{privacyMode}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Safety</Text>
      </View>

      <View style={styles.settingRow} onPress={handleDeleteAccount}>
        <Text style={styles.settingLabel}>Delete account</Text>
        <Text style={styles.settingArrow}>→</Text>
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
  section: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "var(--border-color)",
  },
  sectionTitle: {
    fontFamily: "var(--font-display)",
    fontSize: 18,
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "var(--card-bg)",
    borderRadius: 8,
    marginBottom: 8,
  },
  settingLabel: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--text-primary)",
  },
  settingArrow: {
    color: "var(--text-secondary)",
    fontSize: 14,
  },
  privacyToggle: {
    padding: 6,
    backgroundColor: "var(--input-bg)",
    borderRadius: 4,
  },
  privacyText: {
    fontFamily: "var(--font-body)",
    color: "var(--text-primary)",
  },
});
