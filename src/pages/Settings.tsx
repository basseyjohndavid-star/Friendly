import { useState, type ReactNode } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

import { Avatar, Button, Card, Field, Header, Notice, Screen } from "../../components/ui";
import { signupSchema } from "../../lib/signup-validation";
import { space, useThemeColors } from "../../lib/theme";

function SettingRow({ label, description, children }: { label: string; description?: string; children: ReactNode }) {
  const colors = useThemeColors();
  return (
    <View style={styles.settingRow}>
      <View style={styles.flex}>
        <Text style={[styles.settingLabel, { color: colors.cardForeground }]}>{label}</Text>
        {description ? <Text style={[styles.settingDesc, { color: colors.mutedForeground }]}>{description}</Text> : null}
      </View>
      {children}
    </View>
  );
}

export default function SettingsScreen({
  displayName,
  onSaveDisplayName,
  onLogOut,
  onBack,
  onOpenModeration,
}: {
  displayName: string;
  onSaveDisplayName: (name: string) => void;
  onLogOut: () => void;
  onBack: () => void;
  onOpenModeration: () => void;
}) {
  const colors = useThemeColors();
  const [name, setName] = useState(displayName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [privateMode, setPrivateMode] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const saveName = () => {
    const result = signupSchema.shape.displayName.safeParse(name.trim());
    if (!result.success) {
      setNameError(result.error.issues[0]?.message ?? "Choose a different name.");
      setSaved(false);
      return;
    }
    setNameError(null);
    onSaveDisplayName(result.data);
    setSaved(true);
  };

  const switchColors = { true: colors.primary, false: colors.border };

  return (
    <Screen>
      <Header title="Settings" onBack={onBack} />

      <View style={styles.identity}>
        <Avatar name={name} size={64} />
        <Text style={[styles.identityName, { color: colors.foreground }]}>{name || "Anonymous"}</Text>
      </View>

      <Card>
        <Text style={[styles.section, { color: colors.mutedForeground }]}>Account</Text>
        <Field
          label="Display name"
          value={name}
          onChangeText={(v) => {
            setName(v);
            setSaved(false);
          }}
          autoCapitalize="none"
          maxLength={24}
          error={nameError}
        />
        <Button label="Save name" variant="secondary" onPress={saveName} disabled={name.trim() === displayName} />
        {saved ? <Notice tone="success" text="Display name updated." /> : null}
      </Card>

      <Card>
        <Text style={[styles.section, { color: colors.mutedForeground }]}>Preferences</Text>
        <SettingRow label="Notifications" description="Get notified when you're matched.">
          <Switch accessibilityLabel="Notifications" value={notifications} onValueChange={setNotifications} trackColor={switchColors} />
        </SettingRow>
        <SettingRow label="Private mode" description="Only reconnected people can see your stories.">
          <Switch accessibilityLabel="Private mode" value={privateMode} onValueChange={setPrivateMode} trackColor={switchColors} />
        </SettingRow>
      </Card>

      <Card>
        <Text style={[styles.section, { color: colors.mutedForeground }]}>Safety</Text>
        <Button label="Moderation console" variant="ghost" onPress={onOpenModeration} />
        <Button label="Log out" variant="ghost" onPress={onLogOut} />
        {confirmingDelete ? (
          <View style={styles.confirm}>
            <Text style={[styles.settingDesc, { color: colors.destructive }]}>
              This permanently deletes your account and conversations. This cannot be undone.
            </Text>
            <View style={styles.row}>
              <Button label="Keep account" variant="ghost" onPress={() => setConfirmingDelete(false)} style={styles.flex} />
              <Button label="Delete" variant="destructive" onPress={onLogOut} style={styles.flex} />
            </View>
          </View>
        ) : (
          <Button label="Delete account" variant="destructive" onPress={() => setConfirmingDelete(true)} />
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  identity: { flexDirection: "row", alignItems: "center", gap: space.item },
  identityName: { fontSize: 20, fontWeight: "700" },
  section: { fontSize: 13, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  settingRow: { flexDirection: "row", alignItems: "center", gap: space.item, paddingVertical: space.inline },
  settingLabel: { fontSize: 16, fontWeight: "500" },
  settingDesc: { fontSize: 14, lineHeight: 20 },
  confirm: { gap: space.item },
  row: { flexDirection: "row", gap: space.item },
  flex: { flex: 1 },
});
