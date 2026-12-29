import { useRef, useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TextInput, View } from "react-native";

import { Button, Header, Row, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

type Message = { id: string; sender: "me" | "them"; text: string; timestamp: number };

const webInputReset = Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : undefined;

function formatTime(timestamp: number): string {
  const d = new Date(timestamp);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function ConversationChat({ onEnd, onCall }: { onEnd: () => void; onCall: () => void }) {
  const colors = useThemeColors();
  const listRef = useRef<FlatList<Message>>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: "welcome", sender: "them", text: "Hey! How's your day going?", timestamp: Date.now() },
  ]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, sender: "me", text: trimmed, timestamp: Date.now() },
    ]);
    setInput("");
  };

  return (
    <Screen
      scroll={false}
      footer={
        <Row>
          <TextInput
            accessibilityLabel="Message"
            placeholder="Type a message…"
            placeholderTextColor={colors.mutedForeground}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
            blurOnSubmit={false}
            style={[
              styles.input,
              { color: colors.foreground, backgroundColor: colors.input, borderColor: colors.border },
              webInputReset,
            ]}
          />
          <Button label="Send" onPress={sendMessage} disabled={!input.trim()} />
        </Row>
      }
    >
      <Header title="Your match" subtitle="Be kind. You can end the conversation at any time." />
      <Row>
        <Button label="Voice call" variant="secondary" onPress={onCall} style={styles.flex} />
        <Button label="End chat" variant="destructive" onPress={onEnd} style={styles.flex} />
      </Row>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        style={styles.flex}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => {
          const mine = item.sender === "me";
          return (
            <View
              style={[
                styles.bubble,
                mine ? styles.mine : styles.theirs,
                { backgroundColor: mine ? colors.primary : colors.secondary },
              ]}
            >
              <Text style={[styles.bubbleText, { color: mine ? colors.primaryForeground : colors.secondaryForeground }]}>
                {item.text}
              </Text>
              <Text style={[styles.time, { color: mine ? colors.primaryForeground : colors.mutedForeground }]}>
                {formatTime(item.timestamp)}
              </Text>
            </View>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  messages: { gap: space.stack, paddingVertical: space.stack },
  bubble: { maxWidth: "80%", borderRadius: 18, paddingHorizontal: space.inset, paddingVertical: space.stack, gap: 2 },
  mine: { alignSelf: "flex-end", borderBottomRightRadius: 4 },
  theirs: { alignSelf: "flex-start", borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 16, lineHeight: 22 },
  time: { fontSize: 11, opacity: 0.8, alignSelf: "flex-end" },
  input: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: space.inset, fontSize: 16 },
});
