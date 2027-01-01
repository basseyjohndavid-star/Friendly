import { Pressable, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../../lib/theme";
import Avatar from "./Avatar";

/** `mark`: a filled square is something new for you, a hollow one is something you sent. */
type Props = { name: string; preview: string; time: string; mark?: "new" | "sent"; onPress: () => void };

export default function ChatListItem({ name, preview, time, mark, onPress }: Props) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.secondary }]}
    >
      <Avatar name={name} />
      <View style={[styles.body, { borderBottomColor: colors.border }]}>
        <Text numberOfLines={1} style={[styles.name, { color: colors.foreground }]}>{name}</Text>
        <View style={styles.status}>
          {mark ? (
            <View style={[styles.mark, { borderColor: colors.primary, backgroundColor: mark === "new" ? colors.primary : "transparent" }]} />
          ) : null}
          <Text numberOfLines={1} style={[styles.preview, { color: colors.mutedForeground }]}>
            {preview}
            {time ? ` · ${time}` : ""}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingLeft: 16 },
  body: { flex: 1, minWidth: 0, paddingVertical: 12, paddingRight: 16, borderBottomWidth: StyleSheet.hairlineWidth, gap: 4 },
  name: { fontSize: 16, fontWeight: "700" },
  status: { flexDirection: "row", alignItems: "center", gap: 6 },
  mark: { width: 11, height: 11, borderRadius: 3, borderWidth: 2 },
  preview: { flex: 1, fontSize: 13 },
});
