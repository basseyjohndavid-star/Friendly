import { useRef } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { useChatColors } from "../../lib/theme";
import MessageBubble from "./MessageBubble";
import { dayLabel, type ChatMessage } from "./types";

type Props = { messages: ChatMessage[]; notice: string; onRetry?: (message: ChatMessage) => void; onHold?: (message: ChatMessage) => void };

export default function MessageList({ messages, notice, onRetry, onHold }: Props) {
  const chat = useChatColors();
  const scroll = useRef<ScrollView>(null);
  // Follow new messages only while the reader is already at the bottom.
  const atBottom = useRef(true);
  const chip = (text: string) => (
    <View style={[styles.chip, { backgroundColor: chat.theirs }]}>
      <Text style={[styles.chipText, { color: chat.meta }]}>{text}</Text>
    </View>
  );

  return (
    <ScrollView
      ref={scroll}
      style={{ flex: 1, backgroundColor: chat.canvas }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      scrollEventThrottle={100}
      onScroll={({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => {
        atBottom.current = contentSize.height - contentOffset.y - layoutMeasurement.height < 80;
      }}
      onContentSizeChange={() => {
        if (atBottom.current) scroll.current?.scrollToEnd({ animated: false });
      }}
    >
      {chip(notice)}
      {messages.map((message, i) => {
        const previous = messages[i - 1];
        const newDay = !previous || dayLabel(previous.at) !== dayLabel(message.at);
        const first = newDay || previous.mine !== message.mine || previous.author !== message.author;
        return (
          <View key={message.clientKey || message.id}>
            {newDay ? chip(dayLabel(message.at)) : null}
            <MessageBubble message={message} first={first} onRetry={onRetry} onHold={onHold} />
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: 8, width: "100%", maxWidth: 720, alignSelf: "center" },
  chip: { alignSelf: "center", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, marginTop: 8, marginHorizontal: 24 },
  chipText: { fontSize: 12, textAlign: "center" },
});
