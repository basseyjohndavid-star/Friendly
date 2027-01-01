import { useEffect, useRef, useState } from "react";
import { Room, RoomEvent, Track } from "livekit-client";

/** Asks for the microphone up front, so a refusal is explained before anyone is rung. */
export async function askForMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((track) => track.stop());
}

/** One audio-only LiveKit room: join, mute, speaker, leave. */
export function useRoom() {
  const room = useRef<Room | null>(null);
  const [state, setState] = useState<"idle" | "connecting" | "connected" | "dropped">("idle");
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [others, setOthers] = useState(0);
  const speakerOn = useRef(true);
  const audio = useRef(new Set<HTMLMediaElement>());

  const leave = () => {
    const current = room.current;
    room.current = null;
    current?.disconnect();
    audio.current.forEach((element) => element.remove());
    audio.current.clear();
    setState("idle");
  };

  // Release the microphone if the screen is closed mid-call.
  useEffect(() => leave, []);

  const join = async (url: string, token: string) => {
    if (room.current) return;
    const next = new Room();
    room.current = next;
    setState("connecting");
    const count = () => setOthers(next.remoteParticipants.size);
    next
      .on(RoomEvent.ParticipantConnected, count)
      .on(RoomEvent.ParticipantDisconnected, count)
      .on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind !== Track.Kind.Audio) return;
        const element = track.attach();
        element.muted = !speakerOn.current;
        audio.current.add(element);
        document.body.appendChild(element);
      })
      .on(RoomEvent.TrackUnsubscribed, (track) =>
        track.detach().forEach((element) => {
          audio.current.delete(element);
          element.remove();
        }),
      )
      .on(RoomEvent.Disconnected, () => {
        if (room.current !== next) return; // we left ourselves
        room.current = null;
        setState("dropped");
      });
    try {
      await next.connect(url, token);
      await next.startAudio();
      await next.localParticipant.setMicrophoneEnabled(true);
      if (room.current !== next) return void next.disconnect();
      setMuted(false);
      count();
      setState("connected");
    } catch (e) {
      leave();
      throw e;
    }
  };

  const toggleMute = async () => {
    await room.current?.localParticipant.setMicrophoneEnabled(muted);
    setMuted(!muted);
  };

  const toggleSpeaker = () => {
    speakerOn.current = !speakerOn.current;
    audio.current.forEach((element) => (element.muted = !speakerOn.current));
    setSpeaker(speakerOn.current);
  };

  return { state, muted, speaker, others, join, leave, toggleMute, toggleSpeaker };
}
