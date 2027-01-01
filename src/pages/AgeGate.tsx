import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import DateOfBirthInput from "../../components/DateOfBirthInput";
import Screen, { Button } from "../../components/Screen";
import { useThemeColors } from "../../lib/theme";

const BLOCKED = "freendly_age_blocked";

export function ageOf(value: string) {
  const [d, m, y] = value.split("/").map(Number);
  if (!y) return null;
  const now = new Date();
  const before = now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d);
  return now.getFullYear() - y - (before ? 1 : 0);
}

/** Before any account exists: under 13 stops here, 13 to 17 is told about the teen experience. */
export default function AgeGate({ onPass, onBack }: { onPass: (dateOfBirth: string) => void; onBack: () => void }) {
  const colors = useThemeColors();
  const [dob, setDob] = useState("");
  const [blocked, setBlocked] = useState(() => globalThis.sessionStorage?.getItem(BLOCKED) === "1");
  const age = ageOf(dob);
  const teen = age !== null && age >= 13 && age < 18;
  const text = [styles.text, { color: colors.mutedForeground }];

  const next = () => {
    if (age === null) return;
    if (age < 13) {
      globalThis.sessionStorage?.setItem(BLOCKED, "1");
      return setBlocked(true);
    }
    onPass(dob);
  };

  return (
    <Screen title="Your age" onBack={onBack}>
      <View style={styles.body}>
        {blocked ? (
          <>
            <Text style={[styles.heading, { color: colors.foreground }]}>You cannot use Freendly yet</Text>
            <Text style={text}>Freendly is for people aged 13 and over. Nothing you entered has been saved.</Text>
          </>
        ) : (
          <>
            <Text style={[styles.heading, { color: colors.foreground }]}>When were you born?</Text>
            <Text style={text}>
              You must be 13 or older. People aged 13 to 17 only meet other teens. Adults only meet adults. Your date of
              birth is never shown to anyone you talk to.
            </Text>
            <View style={[styles.input, { borderColor: colors.border, backgroundColor: colors.input }]}>
              <DateOfBirthInput value={dob} onChangeText={setDob} anyAge />
            </View>
            {teen ? (
              <Text style={[styles.text, { color: colors.primary }]}>
                You will get the teen experience: text chat with other teens. Voice calls and stories are off.
              </Text>
            ) : null}
            <Button label="Continue" onPress={next} />
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { padding: 24, gap: 16 },
  heading: { fontSize: 24, fontWeight: "700" },
  text: { fontSize: 15, lineHeight: 22 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, minHeight: 52, justifyContent: "center" },
});
