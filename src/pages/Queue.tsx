import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import Screen, { Button, State } from "../../components/Screen";
import { api, type Profile } from "../../lib/api";
import { LANGUAGES, PURPOSES } from "../../lib/preferences";
import { useThemeColors } from "../../lib/theme";

const POLL_MS = 3000;
const NO_MATCH_AFTER = 45;
const TIMEOUT_AFTER = 180;

type Phase = "searching" | "idle" | "timeout" | "error";

/** Waits until the server pairs this person with someone, then opens the chat. */
export default function QueueScreen({ me, onMatched, onEdit }: { me: Profile; onMatched: (id: string) => void; onEdit: () => void }) {
  const colors = useThemeColors();
  const [phase, setPhase] = useState<Phase>("searching");
  const [waited, setWaited] = useState(0);
  const [broaden, setBroaden] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const matched = useRef(onMatched);
  matched.current = onMatched;
  const wide = useRef(broaden);
  wide.current = broaden;

  useEffect(() => {
    if (phase !== "searching") return;
    const started = Date.now();
    let stopped = false;
    let found = false;
    let timer: ReturnType<typeof setTimeout>;
    let request: Promise<unknown> = Promise.resolve();
    const clock = setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000);
      setWaited(seconds);
      if (seconds >= TIMEOUT_AFTER) setPhase("timeout");
    }, 1000);

    const check = () => {
      request = api<{ conversationId: string | null }>("POST", "/queue", { broaden: wide.current }).then(
        ({ conversationId }) => {
          if (conversationId) {
            found = true;
            if (!stopped) matched.current(conversationId);
          } else if (!stopped) timer = setTimeout(check, POLL_MS);
        },
        (e: Error) => {
          if (stopped) return;
          setError(e.message);
          setPhase("error");
        },
      );
    };
    check();

    return () => {
      stopped = true;
      clearTimeout(timer);
      clearInterval(clock);
      // Leave only after any check in flight, so it cannot put us back in the queue.
      request.finally(() => !found && api("DELETE", "/queue").catch(() => {}));
    };
  }, [phase]);

  const retry = () => {
    setError(null);
    setWaited(0);
    setPhase("searching");
  };
  const looking = phase === "searching";
  const purpose = PURPOSES.find((p) => p.value === me.purpose)?.label ?? "Any";
  const language = LANGUAGES.find((l) => l.value === me.language)?.label;
  const muted = [styles.text, { color: colors.mutedForeground }];

  return (
    <Screen title="Find someone">
      <State
        title={
          looking
            ? waited >= NO_MATCH_AFTER
              ? "No one matching yet"
              : "Looking for someone to talk to…"
            : phase === "timeout"
              ? "No one is free right now"
              : phase === "error"
                ? "Search stopped"
                : "Ready when you are"
        }
        text={phase === "error" ? error ?? undefined : phase === "timeout" ? "We stopped searching after 3 minutes." : undefined}
        action={
          <View style={styles.actions}>
            {looking ? (
              <>
                <ActivityIndicator color={colors.primary} />
                <Text style={[styles.elapsed, { color: colors.foreground }]}>
                  {Math.floor(waited / 60)}:{String(waited % 60).padStart(2, "0")}
                </Text>
              </>
            ) : null}
            <Text style={muted}>
              {broaden ? "Any purpose or language, with others who broadened too" : `${purpose} · ${language}`}
              {me.ageGroup === "13-17" ? " · Teens only" : ""}
            </Text>
            {!broaden && ((looking && waited >= NO_MATCH_AFTER) || phase === "timeout") ? (
              <Button
                label="Broaden my search"
                onPress={() => {
                  setBroaden(true);
                  if (!looking) retry();
                }}
              />
            ) : null}
            {looking ? (
              <Button quiet label="Cancel" onPress={() => setPhase("idle")} />
            ) : (
              <>
                <Button label={phase === "idle" ? "Find someone" : "Try again"} onPress={retry} />
                <Button quiet label="Change preferences" onPress={onEdit} />
              </>
            )}
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 12, alignItems: "center" },
  elapsed: { fontSize: 20, fontVariant: ["tabular-nums"], fontWeight: "600" },
  text: { fontSize: 14, textAlign: "center" },
});
