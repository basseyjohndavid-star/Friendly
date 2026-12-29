import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import DateOfBirthInput from "../../components/DateOfBirthInput";
import { Button, Header, Screen } from "../../components/ui";
import { signupSchema } from "../../lib/signup-validation";
import { space, useThemeColors } from "../../lib/theme";

export default function AgeGate({ onContinue, onBack }: { onContinue: (dob: string) => void; onBack: () => void }) {
  const colors = useThemeColors();
  const [dob, setDob] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    const result = signupSchema.shape.dateOfBirth.safeParse(dob);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter a valid date of birth.");
      return;
    }
    setError(null);
    onContinue(dob);
  };

  return (
    <Screen
      footer={
        <View style={styles.actions}>
          <Button label="Cancel" variant="ghost" onPress={onBack} style={styles.flex} />
          <Button label="Continue" onPress={handleContinue} style={styles.flex} />
        </View>
      }
    >
      <Header title="How old are you?" subtitle="Freendly is for people 13 and older. Your birthday is never shown to anyone." />
      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.foreground }]}>Date of birth</Text>
        <View
          style={[
            styles.inputShell,
            { backgroundColor: colors.input, borderColor: error ? colors.destructive : colors.border },
          ]}
        >
          <DateOfBirthInput value={dob} onChangeText={setDob} />
        </View>
        {error ? (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.destructive }]}>
            {error}
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.stack },
  label: { fontSize: 14, fontWeight: "600" },
  inputShell: { flexDirection: "row", borderWidth: 1, borderRadius: 12, paddingHorizontal: space.inset },
  error: { fontSize: 14, lineHeight: 20 },
  actions: { flexDirection: "row", gap: space.item },
  flex: { flex: 1 },
});
