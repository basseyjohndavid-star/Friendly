import React, { useState, useEffect } from "react";
// LiveKit React SDK – use the new @livekit/react-components package
import { LiveKitRoom } from "@livekit/react-components";

const API_BASE = process.env.EXPO_PUBLIC_API_URL || "https://api.freendly.app";
// LiveKit Cloud project URL (set EXPO_PUBLIC_LIVEKIT_URL in Vercel for prod)
const LIVEKIT_URL = process.env.EXPO_PUBLIC_LIVEKIT_URL || "wss://freendly-ugqrdj7x.livekit.cloud";

// ---------------------------------------------------
// VoiceCall – joins a LiveKit room after accepting a voice invite
// ---------------------------------------------------
export default function VoiceCall() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function join() {
      // TODO: replace with the real conversation ID from your context/navigation
      const convId = "current-conversation-id";
      try {
        const res = await fetch(`${API_BASE}/conversations/${convId}/voice-invites/${convId}/accept`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        setToken(data.token ?? null);
        setReady(true);
      } catch (e) {
        console.error("Failed to join voice call", e);
      }
    }
    join();
  }, []);

  if (!ready) {
    return placeholderUI();
  }

  // When the token is available, mount the LiveKit room
  return (
    <LiveKitRoom
      url={LIVEKIT_URL}
      token={token}
      room="freendly-room"
      // optional: customise audio/video tracks here
    />
  );
}

function placeholderUI() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <header className="border-b border-gray-700 pb-4">
        <h1 className="text-3xl font-bold">Freendly – Voice Call</h1>
      </header>

      <main className="max-w-2xl mx-auto p-6">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Audio‑only voice call with your match
          </h2>
          <p className="text-gray-400">
            Your microphone will be requested when you tap “Accept”. You can mute, switch speaker, or end the call at any time.
          </p>

          <div className="relative h-[300px] bg-gray-800 rounded overflow-hidden mt-6">
            {/* Placeholder for local video */}
            <video
              className="absolute inset-0 object-cover"
              autoPlay
              muted
            />
            {/* Placeholder for remote video */}
            <video
              className="absolute inset-0 object-cover"
              autoPlay
            />
          </div>

          <div className="mt-6 flex justify-between">
            <button
              className="rounded bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Mute/Unmute
            </button>
            <button
              className="rounded bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              End call
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}