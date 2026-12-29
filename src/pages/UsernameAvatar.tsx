import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { Avatar, Button, Field, Header, Screen } from "../../components/ui";
import { signupSchema } from "../../lib/signup-validation";
import { space } from "../../lib/theme";

export default function UsernameAvatar({
  initialName = "",
  onContinue,
  onBack,
}: {
  initialName?: string;
  onContinue: (username: string) => void;
  onBack: () => void;
}) {
  const [username, setUsername] = useState(initialName);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    const result = signupSchema.shape.displayName.safeParse(username.trim());
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Choose a different name.");
      return;
    }
    setError(null);
    onContinue(result.data);
  };

  return (
    <Screen
      footer={
        <View style={styles.actions}>
          <Button label="Back" variant="ghost" onPress={onBack} style={styles.flex} />
          <Button label="Continue" onPress={handleContinue} style={styles.flex} />
        </View>
      }
    >
      <Header title="Pick a name" subtitle="This is your pseudonymous identity. Don't use your real name." />
      <View style={styles.avatar}>
        <Avatar name={username} size={96} />
      </View>
      <Field
        label="Display name"
        value={username}
        onChangeText={setUsername}
        placeholder="e.g. night_owl"
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={24}
        returnKeyType="next"
        onSubmitEditing={handleContinue}
        error={error}
        hint="2–24 letters, numbers, spaces, hyphens or underscores."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: "center" },
  actions: { flexDirection: "row", gap: space.item },
  flex: { flex: 1 },
});
