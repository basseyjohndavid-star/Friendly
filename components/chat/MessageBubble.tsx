import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppColorScheme, useChatColors, useThemeColors } from "../../lib/theme";
import Icon from "../Icon";
import { shadeFor } from "./Avatar";
import { clock, type ChatMessage } from "./types";

type Props = { message: ChatMessage; first: boolean; onRetry?: (message: ChatMessage) => void; onHold?: (message: ChatMessage) => void };

/** `first` marks the start of a run from one person: it gets the pointed corner and the name. */
export default function MessageBubble({ message, first, onRetry, onHold }: Props) {
  const colors = useThemeColors();
  const chat = useChatColors();
  const dark = useAppColorScheme() === "dark";
  const { mine, status, author } = message;
  const failed = status === "failed";

  return (
    <View style={[styles.row, { alignItems: mine ? "flex-end" : "flex-start", marginTop: first ? 8 : 2 }]}>
      <Pressable
        disabled={!failed && !onHold}
        onPress={() => failed && onRetry?.(message)}
        onLongPress={() => !mine && onHold?.(message)}
        style={[
          styles.bubble,
          { backgroundColor: mine ? chat.mine : chat.theirs },
          first && (mine ? styles.tailMine : styles.tailTheirs),
        ]}
      >
        {author && first ? (
          <Text style={[styles.author, { color: dark ? colors.primary : shadeFor(author) }]}>{author}</Text>
        ) : null}
        <Text style={[styles.text, { color: colors.foreground }]}>{message.text}</Text>
        {message.extra}
        <View style={styles.meta}>
          <Text style={[styles.time, { color: chat.meta }]}>{clock(message.at)}</Text>
          {mine && status ? (
            <View accessibilityLabel={status}>
              <Icon
                size={13}
                name={status === "sent" ? "check" : status === "sending" ? "clock" : "alert"}
                color={failed ? colors.destructive : chat.meta}
              />
            </View>
          ) : null}
        </View>
      </Pressable>
      {failed ? <Text style={[styles.failed, { color: colors.destructive }]}>Not sent. Tap to retry.</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 12 },
  bubble: { maxWidth: "82%", borderRadius: 14, paddingHorizontal: 12, paddingTop: 7, paddingBottom: 5 },
  tailMine: { borderTopRightRadius: 3 },
  tailTheirs: { borderTopLeftRadius: 3 },
  author: { fontSize: 13, fontWeight: "700", marginBottom: 2 },
  text: { fontSize: 15, lineHeight: 21 },
  meta: { flexDirection: "row", alignSelf: "flex-end", alignItems: "center", gap: 4, marginLeft: 16 },
  time: { fontSize: 11, fontVariant: ["tabular-nums"] },
  failed: { fontSize: 12, marginTop: 2 },
});
