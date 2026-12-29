import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { matchQueue } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

const POLL_MS = 3000;

type QueueProps = { onMatched: (conversationId: string) => void };

/** Waits until the backend pairs this person with someone, then opens the call. */
export default function QueueScreen({ onMatched }: QueueProps) {
  const colors = useThemeColors();
  const [searching, setSearching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const matched = useRef(onMatched);
  matched.current = onMatched;

  useEffect(() => {
    if (!searching) return;
    const token = window.localStorage.getItem("freendly_token");
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let request: Promise<unknown> = Promise.resolve();

    const check = () => {
      request = matchQueue("POST", token).then(
        ({ conversationId }) => {
          if (stopped) return;
          if (conversationId) return matched.current(conversationId);
          timer = setTimeout(check, POLL_MS);
        },
        (e: Error) => {
          if (stopped) return;
          setError(e.message);
          setSearching(false);
        },
      );
    };
    check();

    return () => {
      stopped = true;
      clearTimeout(timer);
      // Leave only after any check in flight, so it cannot put us back in the queue.
      request.finally(() => matchQueue("DELETE", token).catch(() => {}));
    };
  }, [searching]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.foreground }]}>
        {searching ? "Looking for someone to talk to…" : "Ready when you are"}
      </Text>
      {searching ? <ActivityIndicator color={colors.primary} /> : null}
      {error ? <Text style={[styles.text, { color: colors.destructive }]}>{error}</Text> : null}
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setError(null);
          setSearching(!searching);
        }}
        style={[styles.button, { backgroundColor: searching ? colors.secondary : colors.primary }]}
      >
        <Text style={[styles.buttonText, { color: searching ? colors.secondaryForeground : colors.primaryForeground }]}>
          {searching ? "Cancel" : "Find someone"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: "100%", alignItems: "center", justifyContent: "center", padding: 24, gap: 24 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center" },
  text: { fontSize: 16, textAlign: "center" },
  button: { borderRadius: 8, paddingHorizontal: 24, paddingVertical: 14 },
  buttonText: { fontSize: 16, fontWeight: "600" },
});
