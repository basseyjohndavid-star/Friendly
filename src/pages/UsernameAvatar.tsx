import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import Avatar from "../../components/chat/Avatar";
import { Field, Toast } from "../../components/Form";
import { Button } from "../../components/Screen";
import { api } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

/** Step 1: the public name. The avatar is generated from it, so there is no photo to upload. */
export default function UsernameAvatar({ initial, onDone }: { initial: string; onDone: () => void }) {
  const colors = useThemeColors();
  const [name, setName] = useState(initial);
  const [problem, setProblem] = useState<string | null>(null);
  const [free, setFree] = useState(false);

  useEffect(() => {
    setFree(false);
    let stale = false;
    const timer = setTimeout(() => {
      api<{ problem: string | null }>("POST", "/username/check", { username: name }).then(
        (r) => {
          if (stale) return;
          setProblem(r.problem);
          setFree(!r.problem);
        },
        (e: Error) => !stale && setProblem(e.message),
      );
    }, 400);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [name]);

  const save = () => api("POST", "/username", { username: name }).then(onDone, (e: Error) => setProblem(e.message));

  return (
    <View style={styles.body}>
      <Text style={[styles.heading, { color: colors.foreground }]}>Choose your username</Text>
      <View style={styles.preview}>
        <Avatar name={name || "?"} size={96} />
        <Text style={[styles.name, { color: colors.foreground }]}>{name.trim() || "Your name"}</Text>
      </View>
      <Field
        label="Username"
        value={name}
        onChangeText={setName}
        maxLength={24}
        error={name ? problem : null}
        hint="Not your real name. No phone numbers, emails or social handles."
      />
      <Toast text={free ? "This name is free" : null} />
      <Button label="Use this name" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  body: { padding: 24, gap: 16 },
  heading: { fontSize: 24, fontWeight: "700" },
  preview: { alignItems: "center", gap: 8 },
  name: { fontSize: 18, fontWeight: "700" },
});
