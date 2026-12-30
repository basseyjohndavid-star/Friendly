import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import Avatar from "../../components/chat/Avatar";
import Icon from "../../components/Icon";
import Screen, { State } from "../../components/Screen";
import { getMe, type Profile as Me } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

export default function Profile({ onNavigate }: { onNavigate: (to: string) => void }) {
  const colors = useThemeColors();
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getMe().then(({ user }) => setMe(user), (e: Error) => setError(e.message));
  }, []);

  return (
    <Screen title="You">
      {!me ? (
        <State loading={!error} title={error ? "Could not load your profile" : undefined} text={error ?? undefined} />
      ) : (
        <>
          <View style={styles.head}>
            <Avatar name={me.displayName} size={88} />
            <Text style={[styles.name, { color: colors.foreground }]}>{me.displayName}</Text>
            <Text style={{ color: colors.mutedForeground }}>
              {me.isVerified ? "Verified" : "Not verified yet"}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => onNavigate("/settings")}
            style={[styles.row, { borderColor: colors.border }]}
          >
            <Text style={[styles.rowText, { color: colors.foreground }]}>Settings and privacy</Text>
            <Icon name="chevron" color={colors.mutedForeground} />
          </Pressable>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { alignItems: "center", gap: 8, paddingVertical: 32 },
  name: { fontSize: 22, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth },
  rowText: { fontSize: 16 },
});
