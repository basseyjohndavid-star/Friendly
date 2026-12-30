import { Pressable, StyleSheet, Text, View } from "react-native";

import { useThemeColors } from "../../lib/theme";
import Avatar from "./Avatar";

type Props = { name: string; preview: string; time: string; onPress: () => void };

export default function ChatListItem({ name, preview, time, onPress }: Props) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.secondary }]}
    >
      <Avatar name={name} />
      <View style={[styles.body, { borderBottomColor: colors.border }]}>
        <View style={styles.top}>
          <Text numberOfLines={1} style={[styles.name, { color: colors.foreground }]}>{name}</Text>
          <Text style={[styles.time, { color: colors.mutedForeground }]}>{time}</Text>
        </View>
        <Text numberOfLines={1} style={[styles.preview, { color: colors.mutedForeground }]}>{preview}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingLeft: 16 },
  body: { flex: 1, minWidth: 0, paddingVertical: 14, paddingRight: 16, borderBottomWidth: StyleSheet.hairlineWidth, gap: 3 },
  top: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  name: { flex: 1, fontSize: 16, fontWeight: "600" },
  time: { fontSize: 12, fontVariant: ["tabular-nums"] },
  preview: { fontSize: 14 },
});
