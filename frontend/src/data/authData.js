// Text, paths and validation for the login / sign-up popup (issue #7).
// The rules here match the backend's checks in main.py (AUTH ROUTES).

export const AUTH_PATHS = { login: "/login", signup: "/signup", verify: "/verify-email" };

// Which popup view a URL asks for, or null. /verify-email?email=x keeps the email.
export function authFromLocation(loc = window.location) {
  const path = loc.pathname.replace(/\/+$/, "");
  const mode = Object.keys(AUTH_PATHS).find((m) => AUTH_PATHS[m] === path) ?? null;
  const email = new URLSearchParams(loc.search).get("email") ?? "";
  return { mode, email };
}

export const authText = {
  login: {
    title: "Welcome back",
    intro: "Log in to continue your study of the Quran.",
    submit: "Log in",
    busy: "Logging in…",
    switchPrompt: "Don't have an account?",
    switchLabel: "Sign up",
  },
  signup: {
    title: "Create your account",
    intro: "Join Mudabbir to study the Quran subject by subject.",
    submit: "Create account",
    busy: "Creating account…",
    switchPrompt: "Already have an account?",
    switchLabel: "Log in",
  },
  verify: {
    title: "Check your email",
    intro: "One more step to activate your account.",
    sentTo: "We sent a 6-digit code to",
    noEmail: "We sent a 6-digit code to your email address.",
    note: "Enter the code to activate your account. The code expires in 15 minutes.",
    back: "Back to log in",
  },
  tabs: { login: "Log in", signup: "Sign up" },
  or: "or",
  close: "Close",
  showPassword: "Show password",
  hidePassword: "Hide password",
  google: {
    notConfigured: "Google sign-in isn't configured",
    failed: "Google sign-in failed. Please try again.",
  },
  errors: {
    network: "Can't reach the server. Check your connection and try again.",
    generic: "Something went wrong. Please try again.",
    invalidLogin: "Invalid email or password",
  },
};

export const fieldText = {
  userName: { label: "Full name", placeholder: "e.g. Abdullah Khan" },
  email: { label: "Email", placeholder: "you@example.com" },
  password: { label: "Password", placeholder: "At least 8 characters", hint: "8+ characters with a letter and a number." },
  confirmPassword: { label: "Confirm password", placeholder: "Type your password again" },
  loginPassword: { label: "Password", placeholder: "Your password" },
};

export const validationText = {
  nameRequired: "Please enter your full name.",
  nameLong: "Name must be 100 characters or fewer.",
  emailRequired: "Please enter your email.",
  emailInvalid: "Please enter a valid email address.",
  passwordRequired: "Please enter a password.",
  passwordWeak: "Use at least 8 characters with a letter and a number.",
  confirmRequired: "Please confirm your password.",
  confirmMismatch: "Passwords don't match.",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v) => EMAIL_RE.test(v.trim()) && v.trim().length <= 150;
export const isStrongPassword = (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v);

// Each returns { field: message } for invalid fields only, in form order.
export function validateSignup({ userName, email, password, confirmPassword }) {
  const e = {};
  const name = userName.trim();
  if (!name) e.userName = validationText.nameRequired;
  else if (name.length > 100) e.userName = validationText.nameLong;
  if (!email.trim()) e.email = validationText.emailRequired;
  else if (!isEmail(email)) e.email = validationText.emailInvalid;
  if (!password) e.password = validationText.passwordRequired;
  else if (!isStrongPassword(password)) e.password = validationText.passwordWeak;
  if (!confirmPassword) e.confirmPassword = validationText.confirmRequired;
  else if (confirmPassword !== password) e.confirmPassword = validationText.confirmMismatch;
  return e;
}

export function validateLogin({ email, password }) {
  const e = {};
  if (!email.trim()) e.email = validationText.emailRequired;
  else if (!isEmail(email)) e.email = validationText.emailInvalid;
  if (!password) e.password = validationText.passwordRequired;
  return e;
}
