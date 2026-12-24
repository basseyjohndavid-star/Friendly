import React from "react";
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet, TextInput, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

// Theme import (two‑line starter)
import { getTheme, applyTheme } from "theme-factory";
const theme = getTheme("Desert Rose");
applyTheme(theme);

interface Message {
  id: string;
  sender: "me" | "them";
  text: string;
  timestamp: number;
}

export default function ConversationChat({ navigation }: { navigation: any }) {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");

  // mock initial message
  React.useEffect(() => {
    setMessages((prev) => [
      ...prev,
      { id: "1", sender: "them", text: "Hey! How are you?", timestamp: Date.now() },
    ]);
  }, []);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const newMsg: Message = {
      id: Date().toString(),
      sender: "me",
      text: trimmed,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    // TODO: call API to persist message
    alert("Message sent: " + trimmed);
  };

  const endConversation = () => {
    navigation.goBack();
    // TODO: end call / conversation
    alert("Conversation ended");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.messagesContainer}>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={msg.sender === "me" ? styles.meBubble : styles.themBubble}
          >
            <Text style={msg.sender === "me" ? styles.meText : styles.themText}>
              {msg.text}
            </Text>
            <Text style={msg.sender === "me" ? styles.meTime : styles.themTime}>
              {(msg.timestamp / 1000 | 0) % 60} min ago
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          placeholder="Type a message…
          value={input}
          onChangeText={setInput}
          style={styles.input}
          returnKeyLabel="send"
          onSubmitEditing={sendMessage}
        />
        <Pressable title="Send" onPress={sendMessage} style={styles.sendBtn} />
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
  messagesContainer: {
    padding: 24,
    flexGrow: 1,
  },
  meBubble: {
    backgroundColor: "var(--primary-bg)",
    borderBottomRightRadius: 8,
    padding: 12,
    marginBottom: 12,
    alignSelf: "flex-end",
    maxWidth: "80%",
  },
  themBubble: {
    backgroundColor: "var(--card-bg)",
    borderBottomLeftRadius: 8,
    padding: 12,
    marginBottom: 12,
    alignSelf: "flex-start",
    maxWidth: "80%",
  },
  meText: {
    color: "var(--text-primary)",
    fontFamily: "var(--font-body)",
  },
  themText: {
    color: "var(--text-primary)",
    fontFamily: "var(--font-body)",
  },
  meTime: {
    fontSize: 10,
    color: "var(--text-secondary)",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  themTime: {
    fontSize: 10,
    color: "var(--text-secondary)",
    marginTop: 4,
    alignSelf: "flex-start",
  },
  inputBar: {
    flexDirection: "row",
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: "var(--border-color)",
    backgroundColor: "var(--bg-primary)",
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: "var(--border-color)",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "var(--input-bg)",
    color: "var(--text-primary)",
  },
  sendBtn: {
    marginLeft: 8,
    padding: 12,
    backgroundColor: "var(--button-bg)",
    borderRadius: 8,
  },
});
