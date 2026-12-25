import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, TextInput, Image, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Sunset Boulevard");
applyTheme(theme);

export default function StoriesScreen({ onPublish }: { onPublish: (payload: { type: "text" | "voice", content: string }) => void }) {
  const navigation = useNavigation();
  const [text, setText] = React.useState("");
  const [voiceUri, setVoiceUri] = React.useState<string | null>(null);
  const [recording, setRecording] = React.useState(false);

  const startRecording = () => {
    setRecording(true);
    // TODO: request audio permission, record via expo-av; set voiceUri after stop
    setVoiceUri(`file://${Date.now()}.m4a`);
    setRecording(false);
  };

  const publish = () => {
    if (text.trim()) {
      onPublish({ type: "text", content: text });
      setText("");
      alert("Text story published");
      return;
    }
    if (voiceUri) {
      onPublish({ type: "voice", content: voiceUri });
      setVoiceUri(null);
      alert("Voice story published (will expire in 24 h)");
      return;
    }
    alert("Add text or record a voice clip before publishing");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Voice Stories</Text>
        <Text style={styles.subtitle}>Share a short update (text or voice, no video)</Text>
      </View>

      {/* Text input */}
      <View style={styles.textInputArea}>
        <TextInput
          placeholder="What's on your mind?"
          value={text}
          onChangeText={setText}
          style={styles.textInput}
          returnKeyLabel="done"
          onSubmitEditing={publish}
        />
      </View>

      {/* Voice recorder */}
      <View style={styles.controls}>
        <Pressable title={recording ? "Recording…" : "Record voice"} onPress={startRecording} style={styles.recordBtn} />
        {voiceUri && (
          <View style={styles.preview}>
            <Image source={{ uri: voiceUri }} style={styles.previewImg} />
            <Pressable title="Publish voice" onPress={publish} style={styles.publishBtn} />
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
  textInputArea: {
    padding: 24,
  },
  textInput: {
    height: 48,
    borderWidth: 1,
    borderColor: "var(--border-color)",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "var(--input-bg)",
    color: "var(--text-primary)",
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
    width: 180,
    height: 180,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 12,
    backgroundColor: "var(--card-bg)",
  },
  previewImg: {
    width: "100%",
    height: "100%",
  },
  publishBtn: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
