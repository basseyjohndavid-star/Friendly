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

/** Every logged-in request. Server messages are written for people, so show them as they are. */
export async function api<T = { success: boolean }>(method: string, path: string, body?: object): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${getToken() ?? ""}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    keepalive: method === "DELETE",
  }).catch(() => {
    throw new Error("You seem to be offline. Check your connection and try again.");
  });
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
  connected: boolean;
};

export type ServerMessage = { id: string; sender: string; text: string; createdAt: string; clientKey: string | null };

export type Profile = {
  id: string;
  displayName: string;
  username: string | null;
  email: string;
  ageGroup: "13-17" | "18+";
  isVerified: boolean;
  verificationStatus: "not_started" | "awaiting_provider" | "pending" | "verified" | "failed";
  purpose: string | null;
  interests: string[];
  language: "en" | "pcm";
  notifications: boolean;
  messageTtlHours: 1 | 8 | 24;
  storyAudience: "connections" | "nobody";
  allowCalls: boolean;
  suspended: boolean;
  moderator: boolean;
};

export type Thread = {
  name: string;
  ended: boolean;
  reconnectRequested: boolean;
  connected: boolean;
  messages: ServerMessage[];
};

export const getConversations = () => api<{ conversations: ConversationSummary[] }>("GET", "/conversations");
export const getMessages = (id: string) => api<Thread>("GET", `/conversations/${encodeURIComponent(id)}/messages`);
export const getMe = () => api<{ user: Profile }>("GET", "/me");
