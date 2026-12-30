import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import Screen, { Button } from "../../components/Screen";
import { getMe, signOut, type Profile } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

export default function Settings({ onBack }: { onBack: () => void }) {
  const colors = useThemeColors();
  const [me, setMe] = useState<Profile | null>(null);

  useEffect(() => {
    getMe().then(({ user }) => setMe(user), () => {});
  }, []);

  const rows = [
    ["Display name", me?.displayName ?? "…", "This is what people you talk to see."],
    ["Email", me?.email ?? "…", "Only you can see this."],
    ["Messages", "24 hours", "Every message expires a day after it is sent. Screenshots are still possible."],
  ];

  return (
    <Screen title="Settings" onBack={onBack}>
      {rows.map(([label, value, hint]) => (
        <View key={label} style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
          <Text style={[styles.value, { color: colors.foreground }]}>{value}</Text>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>{hint}</Text>
        </View>
      ))}
      <View style={styles.actions}>
        <Button quiet label="Log out" onPress={signOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, gap: 4, borderBottomWidth: StyleSheet.hairlineWidth },
  label: { fontSize: 13, lineHeight: 18 },
  value: { fontSize: 16 },
  actions: { padding: 16, marginTop: 16 },
});
