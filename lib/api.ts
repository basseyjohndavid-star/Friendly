/**
 * Minimal API client for the Freendly backend.
 * Replace `BASE_URL` with your actual backend URL (e.g. https://your-railway-url.up.railway.app)
 */
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://10.0.2.2:3000";

export interface RegisterPayload {
  displayName: string;
  email: string;
  password: string;
  dateOfBirth: string; // dd/MM/yyyy
}

export interface AuthResponse {
  success: boolean;
  user?: {
    id: string;
    displayName: string;
    email: string;
  };
  token?: string;
  error?: string;
}

/**
 * Register a new user.
 * The frontend validates the payload with the Zod schema from `lib/signup-validation.ts`
 * before sending it to the backend.
 */
export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: AuthResponse = await res.json();

  if (!res.ok) {
    // You may want to map specific status codes to user‑friendly messages
    throw new Error(data.error || "Registration failed");
  }

  return data;
}

/**
 * Log in an existing user.
 */
export async function login(payload: { email: string; password: string }): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data: AuthResponse = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Login failed");
  }

  return data;
}
