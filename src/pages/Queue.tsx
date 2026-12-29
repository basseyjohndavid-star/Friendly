import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { Button, Card, Header, Row, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function QueueScreen({
  purpose,
  onChangePurpose,
  onStartChat,
  onJoinCall,
  onNavigate,
}: {
  purpose: string;
  onChangePurpose: () => void;
  onStartChat: () => void;
  onJoinCall: () => void;
  onNavigate: (to: "/stories" | "/profile" | "/settings") => void;
}) {
  const colors = useThemeColors();
  const [searching, setSearching] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!searching) return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [searching]);

  const toggleSearch = () => {
    setSearching((s) => !s);
    setElapsed(0);
  };

  return (
    <Screen
      footer={
        <Row style={styles.nav}>
          <Button label="Stories" variant="ghost" onPress={() => onNavigate("/stories")} style={styles.flex} />
          <Button label="Profile" variant="ghost" onPress={() => onNavigate("/profile")} style={styles.flex} />
          <Button label="Settings" variant="ghost" onPress={() => onNavigate("/settings")} style={styles.flex} />
        </Row>
      }
    >
      <Header
        title={searching ? "Finding your match" : "Matching paused"}
        subtitle={searching ? "Hang tight — we're looking for someone compatible." : "Resume whenever you're ready."}
      />

      <Card style={styles.status}>
        {searching ? <ActivityIndicator color={colors.primary} size="large" /> : null}
        <Text style={[styles.timer, { color: colors.foreground }]} accessibilityLabel={`Searching for ${elapsed} seconds`}>
          {formatElapsed(elapsed)}
        </Text>
        <Text style={[styles.purpose, { color: colors.mutedForeground }]}>Looking for: {purpose}</Text>
        <Button label="Change purpose" variant="ghost" onPress={onChangePurpose} />
      </Card>

      <View style={styles.actions}>
        <Button label="Start text chat" onPress={onStartChat} />
        <Button label="Start voice call" variant="secondary" onPress={onJoinCall} />
        <Button label={searching ? "Pause matching" : "Resume matching"} variant="ghost" onPress={toggleSearch} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  status: { alignItems: "center", paddingVertical: space.group, gap: space.item },
  timer: { fontSize: 40, fontWeight: "700", fontVariant: ["tabular-nums"] },
  purpose: { fontSize: 15 },
  actions: { gap: space.item },
  nav: { gap: space.stack },
  flex: { flex: 1 },
});
