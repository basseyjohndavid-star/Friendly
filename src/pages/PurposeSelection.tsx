import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Choices, Toast } from "../../components/Form";
import { Button } from "../../components/Screen";
import { api, type Profile } from "../../lib/api";
import { INTERESTS, LANGUAGES, PURPOSES, toggle } from "../../lib/preferences";
import { useThemeColors } from "../../lib/theme";

/** Step 3, and the same form later from Settings. */
export default function PurposeSelection({ me, onDone, label = "Finish" }: { me: Profile; onDone: () => void; label?: string }) {
  const colors = useThemeColors();
  const [purpose, setPurpose] = useState(me.purpose);
  const [interests, setInterests] = useState(me.interests);
  const [language, setLanguage] = useState(me.language);
  const [error, setError] = useState<string | null>(null);

  const save = () => {
    if (!purpose) return setError("Pick what you are here for");
    api("PATCH", "/me", { purpose, interests, language }).then(onDone, (e: Error) => setError(e.message));
  };

  return (
    <View style={styles.body}>
      <Text style={[styles.heading, { color: colors.foreground }]}>What are you here for?</Text>
      <Choices options={PURPOSES} value={purpose} onChange={setPurpose} />
      <Choices label="Interests (optional)" options={INTERESTS} value={interests} onChange={(i) => setInterests(toggle(interests, i))} />
      <Choices label="Language" options={LANGUAGES} value={language} onChange={setLanguage} />
      <Toast text={error} bad />
      <Button label={label} onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  body: { padding: 24, gap: 20 },
  heading: { fontSize: 24, fontWeight: "700" },
});
