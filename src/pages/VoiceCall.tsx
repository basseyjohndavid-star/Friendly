import React from "react";

export default function VoiceCall() {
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