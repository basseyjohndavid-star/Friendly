import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Room, RoomEvent, Track } from "livekit-client";

import { getCallToken } from "../../lib/api";
import { useThemeColors } from "../../lib/theme";

type Status = "idle" | "connecting" | "connected" | "ended";

/** Audio-only call for one conversation: open /call?conversation=<id>. */
type Props = { onFindAnother: () => void; onBackToChat: () => void };

export default function VoiceCall({ onFindAnother, onBackToChat }: Props) {
  const colors = useThemeColors();
  const room = useRef<Room | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [muted, setMuted] = useState(false);
  const [others, setOthers] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const conversationId = new URLSearchParams(window.location.search).get("conversation");

  const hangUp = () => {
    const current = room.current;
    room.current = null;
    current?.disconnect();
  };

  // Release the microphone if the screen is closed mid-call.
  useEffect(() => hangUp, []);

  const join = async () => {
    if (!conversationId || room.current) return;
    setError(null);
    setStatus("connecting");
    const next = new Room();
    room.current = next;
    const count = () => setOthers(next.remoteParticipants.size);
    next
      .on(RoomEvent.ParticipantConnected, count)
      .on(RoomEvent.ParticipantDisconnected, count)
      .on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind === Track.Kind.Audio) document.body.appendChild(track.attach());
      })
      .on(RoomEvent.TrackUnsubscribed, (track) => track.detach().forEach((element) => element.remove()))
      .on(RoomEvent.Disconnected, () => {
        if (room.current !== next) return; // we hung up ourselves
        room.current = null;
        setStatus("ended");
      });
    try {
      const { url, token } = await getCallToken(conversationId, window.localStorage.getItem("freendly_token"));
      await next.connect(url, token);
      await next.startAudio();
      await next.localParticipant.setMicrophoneEnabled(true);
      if (room.current !== next) return void next.disconnect();
      setMuted(false);
      count();
      setStatus("connected");
    } catch (e) {
      hangUp();
      setStatus("idle");
      setError(e instanceof Error ? e.message : "Could not join the call");
    }
  };

  const toggleMute = async () => {
    await room.current?.localParticipant.setMicrophoneEnabled(muted);
    setMuted(!muted);
  };

  const button = (label: string, onPress: () => void, color: string, textColor: string, disabled = false) => (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, { backgroundColor: color, opacity: disabled ? 0.5 : 1 }]}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{label}</Text>
    </Pressable>
  );

  const message = !conversationId
    ? "There is no conversation to call yet."
    : {
        idle: "Audio only. Your microphone is requested when you join.",
        connecting: "Connecting…",
        connected: others ? "You are talking with your match." : "Waiting for your match to join…",
        ended: "Call ended.",
      }[status];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.foreground }]}>Voice call</Text>
      <Text style={[styles.text, { color: colors.mutedForeground }]}>{message}</Text>
      {error ? <Text style={[styles.text, { color: colors.destructive }]}>{error}</Text> : null}
      <View style={styles.actions}>
        {status === "connected" ? (
          <>
            {button(muted ? "Unmute" : "Mute", toggleMute, colors.secondary, colors.secondaryForeground)}
            {button("End call", () => { hangUp(); setStatus("ended"); }, colors.destructive, colors.destructiveForeground)}
          </>
        ) : (
          <>
            {button("Join call", join, colors.primary, colors.primaryForeground, !conversationId || status === "connecting")}
            {status === "connecting"
              ? null
              : button("Find someone else", onFindAnother, colors.secondary, colors.secondaryForeground)}
            {conversationId && status !== "connecting"
              ? button("Back to chat", onBackToChat, colors.secondary, colors.secondaryForeground)
              : null}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: "100%", alignItems: "center", justifyContent: "center", padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: "700" },
  text: { fontSize: 16, textAlign: "center" },
  actions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 16 },
  button: { borderRadius: 8, paddingHorizontal: 24, paddingVertical: 14 },
  buttonText: { fontSize: 16, fontWeight: "600" },
});
