import React from "react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <header className="border-b border-gray-700 pb-4">
        <h1 className="text-3xl font-bold">Freendly</h1>
      </header>

      <main className="max-w-2xl mx-auto p-6">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            A calm, welcoming place to meet people through conversation — without making appearance the price of entry.
          </h2>
          <p className="text-gray-400">
            We’re built for Nigeria‑first connection, pseudonymous by default, and safety‑first at every step.
          </p>
          <button
            className="mt-6 rounded bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            onClick={() => {
              if (typeof window !== "undefined") window.location.href = "/login";
            }}
          >
            Get Started
          </button>
        </section>
      </main>
    </div>
  );
}