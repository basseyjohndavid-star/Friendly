import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { api } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";
import { Button } from "../Screen";

type Incoming = { id: string; conversationId: string; name: string };

/** Rings wherever you are in the app. Adults only; the server refuses calls to anyone else. */
export default function IncomingCall({ onOpen }: { onOpen: (conversationId: string) => void }) {
  const colors = useThemeColors();
  const [call, setCall] = useState<Incoming | null>(null);

  useEffect(() => {
    const check = () => api<{ call: Incoming | null }>("GET", "/calls/incoming").then((r) => setCall(r.call), () => {});
    check();
    const poll = setInterval(check, 4000);
    return () => clearInterval(poll);
  }, []);

  if (!call) return null;
  return (
    <View accessibilityRole="alert" style={[styles.bar, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text numberOfLines={1} style={[styles.text, { color: colors.foreground }]}>{call.name} is calling</Text>
      <Button label="Answer" onPress={() => onOpen(call.conversationId)} />
      <Button
        quiet
        label="Decline"
        onPress={() => {
          setCall(null);
          api("POST", `/calls/${call.id}/decline`).catch(() => {});
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderTopWidth: StyleSheet.hairlineWidth },
  text: { flex: 1, fontSize: 15, fontWeight: "700" },
});
