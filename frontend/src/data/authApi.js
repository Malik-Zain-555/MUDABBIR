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

export async function request(path, { body, token, method = body ? "POST" : "GET", base = API } = {}) {
  const form = body instanceof FormData; // the browser sets its own Content-Type
  let res;
  try {
    res = await fetch(`${base}${path}`, {
      method,
      headers: {
        ...(body && !form ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: form ? body : body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new AuthError(0, null); // network error / server asleep
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new AuthError(res.status, data.detail ?? null);
  return data;
}

export const signup = (form, role) =>
  request("/signup", {
    body: { userName: form.userName.trim(), email: form.email.trim().toLowerCase(), password: form.password, role },
  });

export const login = (form) =>
  request("/login", { body: { email: form.email.trim().toLowerCase(), password: form.password } });

// `role` only matters when Google creates a new account.
export const googleLogin = (credential, role) => request("/google", { body: { credential, role } });

export const fetchMe = (token) => request("/me", { token });

export const verifyEmail = (email, code) =>
  request("/verify-email", { body: { email: email.trim().toLowerCase(), code } });

export const resendCode = (email) => request("/resend-code", { body: { email: email.trim().toLowerCase() } });

// Forgot password: the email gets a one-time link to /reset-password?token=…
export const forgotPassword = (email) =>
  request("/forgot-password", { body: { email: email.trim().toLowerCase() } });

export const resetPassword = (token, password) => request("/reset-password", { body: { token, password } });

// Account settings (needs the login token).
export const getProfile = (token) => request("/profile", { token });

export const updateProfile = (token, changes) => request("/profile", { token, method: "PATCH", body: changes });

export const changePassword = (token, currentPassword, newPassword) =>
  request("/change-password", { token, body: { currentPassword, newPassword } });

// A message for the form from any error thrown above.
export function errorMessage(err, { network, generic }) {
  if (!(err instanceof AuthError) || err.status === 0) return network;
  if (err.status >= 500) return generic;
  if (typeof err.detail === "string") return err.detail;
  return typeof err.detail?.message === "string" ? err.detail.message : generic; // e.g. 429 {message, retryAfter}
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
