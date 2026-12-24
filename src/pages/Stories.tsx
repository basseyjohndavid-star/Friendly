import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, Image, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Sunset Boulevard");
applyTheme(theme);

export default function StoriesScreen({ onRecord, onPublish }: { onRecord: () => void; onPublish: (clipUri: string) => void }) {
  const navigation = useNavigation();
  const [clipUri, setClipUri] = React.useState<string | null>(null);
  const [recording, setRecording] = React.useState(false);

  const startRecording = () => {
    setRecording(true);
    // TODO: request audio permission, record via expo-av or react-native-track-player
    setClipUri(`file://${Date.now()}.m4a`);
    setRecording(false);
    onRecord();
  };

  const publishStory = () => {
    if (!clipUri) {
      alert("No clip to publish");
      return;
    }
    // TODO: upload to stories API with 24h expiry, audience opt‑in
    onPublish(clipUri);
    alert("Story published (will expire in 24 h)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Voice Stories</Text>
        <Text style={styles.subtitle}>Share a short audio update (max 60 s)</Text>
      </View>

      <View style={styles.controls}>
        <Pressable title={recording ? "Recording…" : "Record story"} onPress={startRecording} style={styles.recordBtn} />
        {clipUri && (
          <View style={styles.preview}>
            <Image source={{ uri: clipUri }} style={styles.previewImg} />
            <Pressable title="Publish" onPress={publishStory} style={styles.publishBtn} />
          </View>
        )}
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
  },
  controls: {
    padding: 24,
    alignItems: "center",
  },
  recordBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--primary-bg)",
    borderRadius: 8,
  },
  preview: {
    width: 200,
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 12,
  },
  previewImg: {
    width: "100%",
    height: "100%",
  },
  publishBtn: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
