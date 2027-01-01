import { useRef } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../../lib/theme";
import { shadeFor } from "./Avatar";
import { clock, dayLabel, type ChatMessage } from "./types";

type Props = {
  messages: ChatMessage[];
  name: string;
  notice: string;
  onRetry: (message: ChatMessage) => void;
  onHold: (message: ChatMessage) => void;
};

/** One-to-one chat in the Snapchat manner: no bubbles, a coloured rule and name for each speaker. */
export default function SnapList({ messages, name, notice, onRetry, onHold }: Props) {
  const colors = useThemeColors();
  const scroll = useRef<ScrollView>(null);
  const atBottom = useRef(true);
  const small = [styles.small, { color: colors.mutedForeground }];

  return (
    <ScrollView
      ref={scroll}
      style={styles.flex}
      contentContainerStyle={styles.content}
      scrollEventThrottle={100}
      onScroll={({ nativeEvent: e }) => {
        atBottom.current = e.contentSize.height - e.contentOffset.y - e.layoutMeasurement.height < 80;
      }}
      onContentSizeChange={() => atBottom.current && scroll.current?.scrollToEnd({ animated: false })}
    >
      <Text style={[...small, styles.centre]}>{notice}</Text>
      {messages.map((m, i) => {
        const previous = messages[i - 1];
        const newDay = !previous || dayLabel(previous.at) !== dayLabel(m.at);
        const first = newDay || previous.mine !== m.mine;
        const tone = m.mine ? colors.primary : colors.foreground === "#231b2f" ? "#0b6f7c" : "#23c5d5";
        return (
          <View key={m.clientKey || m.id}>
            {newDay ? <Text style={[...small, styles.centre, styles.day]}>{dayLabel(m.at).toUpperCase()}</Text> : null}
            {first ? (
              <Text style={[styles.who, { color: tone }]}>{m.mine ? "ME" : name.toUpperCase()}</Text>
            ) : null}
            <Pressable
              onPress={() => m.status === "failed" && onRetry(m)}
              onLongPress={() => !m.mine && onHold(m)}
              style={[styles.line, { borderLeftColor: m.mine ? tone : shadeFor(name) }]}
            >
              <Text style={[styles.text, { color: colors.foreground }]}>{m.text}</Text>
              <Text style={[styles.small, { color: m.status === "failed" ? colors.destructive : colors.mutedForeground }]}>
                {m.status === "failed"
                  ? "Not sent. Tap to retry."
                  : m.status === "sending"
                    ? "Sending…"
                    : `${clock(m.at)}${m.mine ? " · Delivered" : ""}`}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, width: "100%", maxWidth: 720, alignSelf: "center" },
  centre: { textAlign: "center" },
  day: { marginTop: 16, fontWeight: "700" },
  who: { fontSize: 12, fontWeight: "800", marginTop: 14, marginBottom: 4 },
  line: { borderLeftWidth: 3, paddingLeft: 10, paddingVertical: 3 },
  text: { fontSize: 16, lineHeight: 23 },
  small: { fontSize: 11, lineHeight: 16 },
});
