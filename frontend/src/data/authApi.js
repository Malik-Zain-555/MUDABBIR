// Fetch helpers for /api/auth/* and the stored login (token + user).
// Passwords are only ever sent to the backend, never stored.

const API = `${import.meta.env.VITE_API_URL}/api/auth`;
const AUTH_KEY = "mudabbir:v1:auth";

// Error with the HTTP status and the backend's `detail` (string or list).
export class AuthError extends Error {
  constructor(status, detail) {
    super(typeof detail === "string" ? detail : "Request failed");
    this.status = status;
    this.detail = detail;
  }
}

async function request(path, { body, token, method = body ? "POST" : "GET" } = {}) {
  let res;
  try {
    res = await fetch(`${API}${path}`, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new AuthError(0, null); // network error / server asleep
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new AuthError(res.status, data.detail ?? null);
  return data;
}

export const signup = (form) =>
  request("/signup", {
    body: { userName: form.userName.trim(), email: form.email.trim().toLowerCase(), password: form.password },
  });

export const login = (form) =>
  request("/login", { body: { email: form.email.trim().toLowerCase(), password: form.password } });

export const googleLogin = (credential) => request("/google", { body: { credential } });

export const fetchMe = (token) => request("/me", { token });

// A message for the form from any error thrown above.
export function errorMessage(err, { network, generic }) {
  if (!(err instanceof AuthError) || err.status === 0) return network;
  return typeof err.detail === "string" && err.status < 500 ? err.detail : generic;
}

// --- stored login ---

export function getAuth() {
  try {
    const saved = JSON.parse(localStorage.getItem(AUTH_KEY));
    return saved?.token && saved?.user ? saved : null;
  } catch {
    return null;
  }
}

export function saveAuth({ token, user }) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user }));
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}
