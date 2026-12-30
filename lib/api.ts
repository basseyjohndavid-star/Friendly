import { Platform } from "react-native";

/**
 * Minimal API client for the Freendly backend.
 * Set EXPO_PUBLIC_API_URL at build time (e.g. https://api.freendly.app).
 */
const FALLBACK_URL = Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export const API_URL = (process.env.EXPO_PUBLIC_API_URL || FALLBACK_URL).replace(/\/+$/, "");

export interface RegisterPayload {
  displayName: string;
  email: string;
  password: string;
  dateOfBirth: string; // dd/MM/yyyy
}

export interface AuthResponse {
  success?: boolean;
  user?: {
    id: string;
    displayName: string;
    email: string;
  };
  token?: string;
  error?: string;
  message?: string;
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  let data: AuthResponse | null = null;
  try {
    data = (await res.json()) as AuthResponse;
  } catch {
    data = null;
  }

  if (!res.ok) {
    throw new Error(data?.error || data?.message || `Request failed with status ${res.status}`);
  }

  return (data ?? {}) as T;
}

/**
 * Register a new user. The frontend validates the payload with the Zod
 * schema from `lib/signup-validation.ts` before sending it here.
 */
export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  return postJson<AuthResponse>("/auth/register", payload);
}

/** Log in an existing user. */
export async function login(payload: { email: string; password: string }): Promise<AuthResponse> {
  return postJson<AuthResponse>("/auth/login", payload);
}

/** A short-lived LiveKit pass for one conversation. Requires a login token. */
export async function getCallToken(conversationId: string, authToken: string | null): Promise<{ url: string; token: string }> {
  const res = await fetch(`${API_URL}/conversations/${encodeURIComponent(conversationId)}/call-token`, {
    method: "POST",
    headers: { Authorization: `Bearer ${authToken ?? ""}` },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.token) {
    throw new Error(data?.error || `Request failed with status ${res.status}`);
  }
  return data;
}

/** Join or check the matching queue (POST), or leave it (DELETE). Requires a login token. */
export async function matchQueue(
  method: "POST" | "DELETE",
  authToken: string | null,
): Promise<{ conversationId?: string | null }> {
  const res = await fetch(`${API_URL}/queue`, {
    method,
    headers: { Authorization: `Bearer ${authToken ?? ""}` },
    keepalive: method === "DELETE",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error(data?.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export function getToken(): string | null {
  try {
    return globalThis.localStorage?.getItem("freendly_token") ?? null;
  } catch {
    return null;
  }
}

export function signOut() {
  globalThis.localStorage?.removeItem("freendly_token");
  globalThis.location?.assign("/login");
}

/** The logged-in user's id, read from the login token. */
export function getUserId(): string {
  try {
    const payload = getToken()!.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return String(JSON.parse(atob(payload)).sub ?? "");
  } catch {
    return "";
  }
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { headers: { Authorization: `Bearer ${getToken() ?? ""}` } });
  if (res.status === 401) signOut();
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || `Request failed with status ${res.status}`);
  return data as T;
}

export type ConversationSummary = {
  id: string;
  name: string;
  createdAt: string;
  endedAt: string | null;
  lastText: string | null;
  lastAt: string | null;
  lastMine: boolean | null;
};

export type ServerMessage = { id: string; sender: string; text: string; createdAt: string; clientKey: string | null };

export type Profile = { displayName: string; email: string; ageGroup: string; isVerified: boolean };

export const getConversations = () => getJson<{ conversations: ConversationSummary[] }>("/conversations");

export const getMessages = (conversationId: string) =>
  getJson<{ name: string; ended: boolean; messages: ServerMessage[] }>(
    `/conversations/${encodeURIComponent(conversationId)}/messages`,
  );

export const getMe = () => getJson<{ user: Profile }>("/me");
