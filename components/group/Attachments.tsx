import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { api } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

/** Loaded only when tapped, to save data. */
export function Photo({ path }: { path: string }) {
  const colors = useThemeColors();
  const [uri, setUri] = useState<string | null>(null);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    if (!wanted) return;
    api<{ mime: string; image: string }>("GET", path).then(
      (r) => setUri(`data:${r.mime};base64,${r.image}`),
      () => setWanted(false),
    );
  }, [wanted, path]);

  return uri ? (
    <Image source={{ uri }} accessibilityLabel="Photo" resizeMode="contain" style={styles.photo} />
  ) : (
    <Pressable accessibilityRole="button" onPress={() => setWanted(true)} style={[styles.choice, { borderColor: colors.border }]}>
      <Text style={{ color: colors.foreground }}>{wanted ? "Loading…" : "Tap to load photo"}</Text>
    </Pressable>
  );
}

type PollProps = { options: string[]; votes: Record<string, number> | null; myVote: number | null; onVote: (choice: number) => void };

export function Poll({ options, votes, myVote, onVote }: PollProps) {
  const colors = useThemeColors();
  const total = Object.values(votes ?? {}).reduce((a, b) => a + b, 0);
  return (
    <View style={styles.poll}>
      {options.map((option, i) => (
        <Pressable
          key={i}
          accessibilityRole="radio"
          aria-checked={myVote === i}
          onPress={() => onVote(i)}
          style={[styles.choice, styles.row, { borderColor: myVote === i ? colors.primary : colors.border }]}
        >
          <Text style={[styles.option, { color: colors.foreground, fontWeight: myVote === i ? "700" : "400" }]}>{option}</Text>
          <Text style={{ color: colors.mutedForeground }}>{votes?.[i] ?? 0}</Text>
        </Pressable>
      ))}
      <Text style={[styles.total, { color: colors.mutedForeground }]}>{total} {total === 1 ? "vote" : "votes"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: { width: 220, height: 220, borderRadius: 8 },
  poll: { gap: 6, minWidth: 220, marginTop: 6 },
  choice: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  option: { flexShrink: 1, fontSize: 14 },
  total: { fontSize: 12 },
});
