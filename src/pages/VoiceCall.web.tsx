import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import AppHeader from "../../components/AppHeader";
import { askForMic, useRoom } from "../../components/call/useRoom.web";
import Icon, { type IconName } from "../../components/Icon";
import { Button } from "../../components/Screen";
import { api } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Call = { id: string; status: "ringing" | "accepted" | "declined" | "cancelled" | "missed" | "ended"; mine: boolean };
export type CallProps = { conversationId?: string; groupId?: string; onBack: () => void };

const OVER: Partial<Record<Call["status"], string>> = {
  declined: "They did not take the call. You can keep chatting.",
  missed: "No answer. You can keep chatting.",
  cancelled: "Call cancelled.",
  ended: "Call ended.",
};
const NO_MIC =
  "Freendly cannot use your microphone. Allow it in your browser's site settings, then try again. Text chat still works.";

/** Voice only. One-to-one calls ring first; group rooms are joined directly. */
export default function VoiceCall({ conversationId, groupId, onBack }: CallProps) {
  const colors = useThemeColors();
  const room = useRoom();
  const [call, setCall] = useState<Call | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [denied, setDenied] = useState(false);
  const [seconds, setSeconds] = useState(0);
  // Only a call seen live here gets an outcome message; older ones are history.
  const live = useRef<string | null>(null);
  const joined = useRef<string | null>(null);

  const fail = (e: unknown) => setError(e instanceof Error ? e.message : "Something went wrong with the call");
  const load = () =>
    api<{ call: Call | null }>("GET", `/conversations/${conversationId}/call`).then(({ call: next }) => {
      if (next && (next.status === "ringing" || next.status === "accepted")) live.current = next.id;
      setCall(next && next.id === live.current ? next : null);
    }, fail);

  useEffect(() => {
    if (!conversationId) return;
    load();
    const poll = setInterval(load, 2500);
    return () => clearInterval(poll);
  }, [conversationId]);

  const connect = async (path: string) => {
    const { url, token } = await api<{ url: string; token: string }>("POST", path);
    await room.join(url, token);
  };

  // Enter the room once the other person has accepted; leave it when the call is over.
  useEffect(() => {
    if (!call) return;
    if (call.status === "accepted" && joined.current !== call.id) {
      joined.current = call.id;
      connect(`/conversations/${conversationId}/call-token`).catch(fail);
    }
    if (call.status !== "accepted" && call.status !== "ringing") room.leave();
  }, [call?.id, call?.status]);

  useEffect(() => {
    if (room.state !== "connected") return setSeconds(0);
    const clock = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(clock);
  }, [room.state]);

  const withMic = async (then: () => Promise<unknown>) => {
    setError(null);
    try {
      await askForMic();
    } catch {
      return setDenied(true);
    }
    setDenied(false);
    await then().catch(fail);
  };

  const move = (action: "accept" | "decline" | "cancel" | "end") => {
    const run = () => api("POST", `/calls/${call!.id}/${action}`).then(load);
    if (action === "accept") return withMic(run);
    if (action === "end") room.leave();
    return run().catch(fail);
  };

  const round = (icon: IconName, label: string, onPress: () => void, color: string, ink: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.control}>
      <View style={[styles.circle, { backgroundColor: color }]}>
        <Icon name={icon} color={ink} size={26} />
      </View>
      <Text style={[styles.caption, { color: colors.mutedForeground }]}>{label}</Text>
    </Pressable>
  );

  const inRoom = room.state === "connected";
  const ringing = call?.status === "ringing";
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const title = inRoom
    ? room.others
      ? time
      : "Waiting for others to join…"
    : room.state === "connecting"
      ? "Connecting…"
      : ringing
        ? call!.mine
          ? "Calling…"
          : "Incoming voice call"
        : (call && OVER[call.status]) || (room.state === "dropped" ? "The call dropped." : "Voice call");

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title={groupId ? "Group call" : "Voice call"} onBack={onBack} />
      <View style={styles.body}>
        <Text accessibilityLiveRegion="polite" style={[styles.title, { color: colors.foreground }]}>{title}</Text>
        {inRoom && groupId ? (
          <Text style={[styles.text, { color: colors.mutedForeground }]}>{room.others + 1} in the call</Text>
        ) : null}
        {!inRoom && !call ? (
          <Text style={[styles.text, { color: colors.mutedForeground }]}>
            {groupId
              ? "Audio only. Everyone in this group can join."
              : "Audio only. Nothing connects unless they accept."}
          </Text>
        ) : null}
        {denied ? <Text style={[styles.text, { color: colors.destructive }]}>{NO_MIC}</Text> : null}
        {error ? <Text style={[styles.text, { color: colors.destructive }]}>{error}</Text> : null}

        <View style={styles.controls}>
          {inRoom ? (
            <>
              {round(room.muted ? "micOff" : "mic", room.muted ? "Unmute" : "Mute", room.toggleMute, colors.secondary, colors.secondaryForeground)}
              {round(room.speaker ? "speaker" : "speakerOff", room.speaker ? "Speaker on" : "Speaker off", room.toggleSpeaker, colors.secondary, colors.secondaryForeground)}
              {round("hangup", "End call", () => (groupId ? (room.leave(), onBack()) : move("end")), colors.destructive, colors.destructiveForeground)}
            </>
          ) : ringing && !call!.mine ? (
            <>
              {round("call", "Accept", () => move("accept"), colors.primary, colors.primaryForeground)}
              {round("hangup", "Decline", () => move("decline"), colors.destructive, colors.destructiveForeground)}
            </>
          ) : ringing ? (
            round("hangup", "Cancel", () => move("cancel"), colors.destructive, colors.destructiveForeground)
          ) : room.state === "connecting" ? null : (
            round(
              "call",
              groupId ? "Join call" : call?.status === "accepted" ? "Rejoin" : "Call",
              () =>
                withMic(async () => {
                  if (groupId) return connect(`/groups/${groupId}/call-token`);
                  if (call?.status === "accepted") return connect(`/conversations/${conversationId}/call-token`);
                  await api("POST", `/conversations/${conversationId}/call`);
                  await load();
                }),
              colors.primary,
              colors.primaryForeground,
            )
          )}
        </View>
        {inRoom || ringing ? null : <Button quiet label="Back to chat" onPress={onBack} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0 },
  body: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 16 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", fontVariant: ["tabular-nums"] },
  text: { fontSize: 15, lineHeight: 22, textAlign: "center", maxWidth: 340 },
  controls: { flexDirection: "row", gap: 28, marginVertical: 24, minHeight: 92 },
  control: { alignItems: "center", gap: 8 },
  circle: { width: 66, height: 66, borderRadius: 33, alignItems: "center", justifyContent: "center" },
  caption: { fontSize: 13 },
});
