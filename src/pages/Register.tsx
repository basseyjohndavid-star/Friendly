import React, { useState } from "react";
import { register } from "../lib/api";

const purposes = [
  "Just Talk",
  "Make Friends",
  "Deep Conversation",
  "Entertainment",
  "Need someone to listen",
  "Nigerian Lounge",
];

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [verification, setVerification] = useState<boolean | null>(null);
  const [purpose, setPurpose] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email || !password || !dob) {
      alert("Please fill all required fields");
      return;
    }
    const payload = {
      email,
      password,
      dateOfBirth: dob, // dd/MM/yyyy
      verification: verification ?? false,
      purpose,
    };
    try {
      const response = await register(payload);
      console.log("Register response:", response);
      if (response.success) {
        alert("Registration successful! Please verify your email.");
        // Optionally navigate elsewhere
      } else {
        alert(response.error || "Registration failed");
      }
    } catch (err: any) {
      alert(err?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <header className="border-b border-gray-700 pb-4">
        <h1 className="text-3xl font-bold">Freendly – Register</h1>
      </header>

      <main className="max-w-2xl mx-auto p-6">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="appearance-none rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="appearance-none rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="dob">
              Date of birth (DD/MM/YYYY)
            </label>
            <input
              id="dob"
              type="text"
              value={dob}
              onChange={e => setDob(e.target.value)}
              className="appearance-none rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="dd/mm/yyyy"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="verification">
              Verify identity (optional for now)
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={verification ?? false}
                onChange={e => setVerification(e.target.checked)}
                className="rounded border-gray-600 focus:ring-indigo-500 data-[state=checked]:bg-indigo-600 data-[state=checked]:focus:ring-3 focus:ring-offset-2"
              />
              <span className="text-sm text-gray-300">I have completed verification</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="purpose">
              Choose a conversation purpose
            </label>
            <select
              id="purpose"
              value={purpose ?? ""}
              onChange={e => setPurpose(e.target.value || null)}
              className="appearance-none rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">Select a purpose</option>
              {purposes.map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="rounded bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            onClick={handleSubmit}
          >
            Continue
          </button>
        </form>
      </main>
    </div>
  );
}