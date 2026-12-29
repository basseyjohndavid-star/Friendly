import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Avatar, Button, Card, Field, Header, Notice, Screen } from "../../components/ui";
import { space, useThemeColors } from "../../lib/theme";

export type ProfileData = { displayName: string; bio: string };

export default function ProfileScreen({
  profile,
  onSave,
  onBack,
}: {
  profile: ProfileData;
  onSave: (next: ProfileData) => void;
  onBack: () => void;
}) {
  const colors = useThemeColors();
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(profile.bio);
  const [saved, setSaved] = useState(false);

  const save = () => {
    onSave({ ...profile, bio: bio.trim() });
    setEditing(false);
    setSaved(true);
  };

  return (
    <Screen>
      <Header title="Profile" onBack={onBack} />
      <View style={styles.identity}>
        <Avatar name={profile.displayName} size={96} />
        <Text style={[styles.name, { color: colors.foreground }]}>{profile.displayName || "Anonymous"}</Text>
      </View>

      {editing ? (
        <>
          <Field label="Bio" value={bio} onChangeText={setBio} placeholder="A line or two about you" multiline maxLength={160} />
          <View style={styles.row}>
            <Button
              label="Cancel"
              variant="ghost"
              style={styles.flex}
              onPress={() => {
                setBio(profile.bio);
                setEditing(false);
              }}
            />
            <Button label="Save" onPress={save} style={styles.flex} />
          </View>
        </>
      ) : (
        <Card>
          <Text style={[styles.section, { color: colors.mutedForeground }]}>Bio</Text>
          <Text style={[styles.bio, { color: profile.bio ? colors.cardForeground : colors.mutedForeground }]}>
            {profile.bio || "You haven't added a bio yet."}
          </Text>
          <Button
            label="Edit bio"
            variant="ghost"
            onPress={() => {
              setSaved(false);
              setEditing(true);
            }}
          />
        </Card>
      )}
      {saved ? <Notice tone="success" text="Profile saved." /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  identity: { alignItems: "center", gap: space.item },
  name: { fontSize: 22, fontWeight: "700" },
  section: { fontSize: 13, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  bio: { fontSize: 16, lineHeight: 23 },
  row: { flexDirection: "row", gap: space.item },
  flex: { flex: 1 },
});
