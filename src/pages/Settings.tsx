import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, Switch, TouchableOpacity, Image, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Ocean Depths");
applyTheme(theme);

export default function SettingsScreen({ navigation }: { navigation: any }) {
  const [notifications, setNotifications] = React.useState(true);
  const [privacyMode, setPrivacyMode] = React.useState("public"); // "public" | "private"
  const [displayName, setDisplayName] = React.useState("");

  const handleSaveProfile = () => {
    // TODO: call API to update display name
    alert("Profile updated: " + displayName);
  };

  const handleDeleteAccount = async () => {
    const confirmed = confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (confirmed) {
      alert("Deleting account…");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Profile header with avatar */}
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: "https://via.placeholder.com/128" }}
          style={styles.avatar}
        />
        <View style={profileDetails}>
          <Text style={styles.displayNameText}>{displayName || "My Profile"}</Text>
          <Text style={styles.usernameText}>@username</Text>
        </View>
        <Pressable title="Edit" onPress={() => navigation.navigate("EditProfile")} style={styles.editButton} />
      </View>

      <View style={styles.divider} />

      {/* Settings sections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Display name</Text>
        <TextInput
          value={displayName}
          onChangeText={setDisplayName}
          style={styles.settingInput}
          placeholder="Enter display name"
        />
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
  profileHeader: {
    padding: 24,
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "var(--card-bg)",
    marginBottom: 8,
  },
  profileDetails: {
    alignItems: "center",
  },
  displayNameText: {
    fontFamily: "var(--font-display)",
    fontSize: 18,
    marginBottom: 2,
  },
  usernameText: {
    color: "var(--text-secondary)",
    fontSize: 14,
  },
  editButton: {
    marginTop: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "var(--button-bg)",
    borderRadius: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "var(--border-color)",
    width: "100%",
    marginVertical: 12,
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
  settingInput: {
    flex: 1,
    marginLeft: 8,
    height: 40,
    borderWidth: 1,
    borderColor: "var(--border-color)",
    borderRadius: 6,
    paddingHorizontal: 8,
    backgroundColor: "var(--input-bg)",
    color: "var(--text-primary)",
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
  settingArrow: {
    color: "var(--text-secondary)",
    fontSize: 14,
  },
});
