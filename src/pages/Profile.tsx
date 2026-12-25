import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Ocean Depths");
applyTheme(theme);

export default function ProfileScreen({ navigation }: { navigation: any }) {
  const [username, setUsername] = React.useState("@freendly_user");
  const [bio, setBio] = React.useState("");
  const [profileImage, setProfileImage] = React.useState(
    "https://via.placeholder.com/150"
  );

  const handleEditPress = () => {
    // Navigate to edit screen or open modal
    alert("Edit profile tapped");
  };

  const handleSavePress = () => {
    // TODO: call API to update profile
    alert("Profile saved");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: profileImage }}
          style={styles.avatar}
        />
        <View style={styles.nameArea}>
          <Text style={styles.nameText}>My Name</Text>
          <Text style={styles.usernameText}>@freendly_user</Text>
        </View>
        <Pressable title="Edit" onPress={handleEditPress} style={styles.editBtn} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Bio</Text>
        <Text style={styles.bioText}>{bio || "Add a short bio…"}</Text>
        <Pressable title="Edit bio" onPress={() => alert("Open bio editor")} style={styles.editLink} />
      </View>

      <View style={styles.buttons}>
        <Pressable title="Save Changes" onPress={handleSavePress} style={styles.saveBtn} />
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
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "var(--card-bg)",
    marginBottom: 8,
  },
  nameArea: {
    alignItems: "center",
  },
  nameText: {
    fontFamily: "var(--font-display)",
    fontSize: 18,
    marginBottom: 2,
  },
  usernameText: {
    color: "var(--text-secondary)",
    fontSize: 14,
  },
  editBtn: {
    marginTop: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "var(--button-bg)",
    borderRadius: 4,
  },
  content: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontFamily: "var(--font-display)",
    fontSize: 16,
    marginBottom: 8,
  },
  bioText: {
    color: "var(--text-secondary)",
    fontSize: 14,
  },
  editLink: {
    marginTop: 4,
    color: "var(--primary-bg)",
    fontSize: 12,
  },
  buttons: {
    padding: 24,
    alignItems: "center",
  },
  saveBtn: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: "var(--primary-bg)",
    borderRadius: 8,
  },
});
