// Text, paths and validation for the login / sign-up popup (issue #7).
// The rules here match the backend's checks in main.py (AUTH ROUTES).

// Email verification (issue #8). The server enforces the same 60 s.
export const CODE_LENGTH = 6;
export const RESEND_SECONDS = 60;

export const AUTH_PATHS = {
  login: "/login",
  signup: "/signup",
  verify: "/verify-email",
  forgot: "/forgot-password",
  reset: "/reset-password",
};
export const ACCOUNT_PATH = "/account";
export const APPLICATION_PATH = "/scholar-application";
export const ADMIN_PATH = "/admin";

// A scholar who isn't approved yet. Logins saved before this field existed count as active.
export const needsApproval = (user) => (user?.accountStatus ?? "ACTIVE") !== "ACTIVE";

// Where to send someone right after they log in.
export function homeFor(user) {
  if (needsApproval(user)) return APPLICATION_PATH;
  return user?.role === "ADMIN" ? ADMIN_PATH : "/";
}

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
    sentTo: "We sent a code to",
    noEmail: "We don't know which email to verify. Sign up again to get a new code.",
    signup: "Back to sign up",
    codeLabel: "6-digit verification code",
    digitLabel: (i) => `Digit ${i} of ${CODE_LENGTH}`,
    note: "Check your inbox (and spam folder). The code expires in 15 minutes.",
    submit: "Verify email",
    busy: "Verifying…",
    incomplete: "Enter all 6 digits of the code.",
    resendPrompt: "Didn't get it?",
    resend: "Resend code",
    resending: "Sending…",
    resendIn: (s) => `Resend code in ${s}s`,
    resent: (email) => `We sent a new code to ${email}.`,
    back: "Back to log in",
  },
  verified: {
    title: "Email verified",
    intro: "Your account is active.",
    message: "Assalamu alaikum! Your email is confirmed and you're now logged in.",
    continue: "Continue",
    scholarIntro: "One step left for scholars.",
    scholarMessage: "Your email is confirmed. Next, send your qualification so an admin can verify you.",
  },
  forgot: {
    title: "Forgot your password?",
    intro: "Enter your email and we'll send you a link to choose a new one.",
    submit: "Send reset link",
    busy: "Sending…",
    sentTitle: "Check your email",
    sent: (email) => `If an account uses ${email}, we've sent it a link to reset the password. The link works once, for 30 minutes.`,
    spam: "Can't find it? Check your spam folder.",
    switchPrompt: "Remembered it?",
    switchLabel: "Log in",
  },
  reset: {
    title: "Choose a new password",
    intro: "Pick a password you haven't used here before.",
    submit: "Save new password",
    busy: "Saving…",
    noToken: "This reset link is incomplete. Ask for a new one and open the link from the email.",
    newLink: "Ask for a new link",
    done: "Your password has been changed. You can log in with it now.",
    login: "Log in",
  },
  roleLegend: "I am joining as",
  roles: [
    { value: "LEARNER", label: "Learner", hint: "Start studying right away." },
    { value: "SCHOLAR", label: "Scholar", hint: "An admin checks your qualification first." },
  ],
  forgotLink: "Forgot password?",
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
  newPassword: { label: "New password", placeholder: "At least 8 characters" },
  currentPassword: { label: "Current password", placeholder: "Your current password" },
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

export function validateReset({ password, confirmPassword }) {
  const e = {};
  if (!password) e.password = validationText.passwordRequired;
  else if (!isStrongPassword(password)) e.password = validationText.passwordWeak;
  if (!confirmPassword) e.confirmPassword = validationText.confirmRequired;
  else if (confirmPassword !== password) e.confirmPassword = validationText.confirmMismatch;
  return e;
}

// --- Account settings page (/account) ---

export const accountText = {
  eyebrow: "My account",
  title: "Account settings",
  intro: "Update your details and keep your account secure.",
  loading: "Loading your account…",
  loggedOutTitle: "Log in to see your account",
  loggedOutBody: "Your session has ended or you're not logged in yet.",
  loggedOutCta: "Log in",
  loadFailed: "Couldn't load your account.",
  retry: "Try again",
  profileTitle: "Profile",
  profileIntro: "This is how you appear on Mudabbir.",
  save: "Save changes",
  saving: "Saving…",
  saved: "Your details have been saved.",
  noChanges: "Nothing has changed.",
  emailNote: "Your email can't be changed here.",
  passwordTitle: "Password",
  passwordIntro: "Use at least 8 characters with a letter and a number.",
  passwordSave: "Change password",
  passwordSaving: "Changing…",
  passwordSaved: "Your password has been changed.",
  googleOnly:
    "You signed up with Google, so you don't have a Mudabbir password yet. To set one, use “Forgot password” with your email.",
  googleOnlyCta: "Set a password",
  aboutTitle: "About this account",
  role: { LEARNER: "Learner", SCHOLAR: "Scholar", ADMIN: "Admin" },
  memberSince: "Member since",
  signIn: "Signs in with",
  google: "Google",
  emailPassword: "Email and password",
  emailAndGoogle: "Email and password, and Google",
  menu: "Account settings",
  admin: "Admin dashboard",
  application: "Scholar verification",
  logOut: "Log out",
  select: "Not set",
};

export const profileFields = {
  userName: { label: "Full name", autoComplete: "name", maxLength: 100 },
  email: { label: "Email", autoComplete: "email" },
  prefferedLanguage: {
    label: "Preferred language",
    options: [
      { value: "URDU", label: "Urdu" },
      { value: "ENGLISH", label: "English" },
    ],
  },
  gender: {
    label: "Gender",
    options: [
      { value: "", label: "Not set" },
      { value: "MALE", label: "Male" },
      { value: "FEMALE", label: "Female" },
    ],
  },
  birthDate: { label: "Date of birth", autoComplete: "bday" },
  highestQualification: { label: "Highest qualification", placeholder: "e.g. BS Computer Science", maxLength: 100 },
  country: { label: "Country", autoComplete: "country-name", placeholder: "e.g. Pakistan", maxLength: 60 },
  city: { label: "City", autoComplete: "address-level2", placeholder: "e.g. Islamabad", maxLength: 60 },
  contactNo1: { label: "Phone", autoComplete: "tel", placeholder: "+92 300 1234567", maxLength: 20 },
  contactNo2: { label: "Second phone (optional)", autoComplete: "tel", placeholder: "+92 51 1234567", maxLength: 20 },
};

// Editable profile fields, in form order (email is read-only).
export const PROFILE_KEYS = [
  "userName",
  "prefferedLanguage",
  "gender",
  "birthDate",
  "highestQualification",
  "country",
  "city",
  "contactNo1",
  "contactNo2",
];

const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

export function validateProfile(p) {
  const e = {};
  if (!p.userName.trim()) e.userName = validationText.nameRequired;
  else if (p.userName.trim().length > 100) e.userName = validationText.nameLong;
  for (const k of ["contactNo1", "contactNo2"]) {
    if (p[k].trim() && !PHONE_RE.test(p[k].trim())) e[k] = "Enter a valid phone number, e.g. +92 300 1234567.";
  }
  if (p.birthDate) {
    const d = new Date(p.birthDate);
    if (Number.isNaN(d.getTime()) || d > new Date() || d.getFullYear() < 1900) e.birthDate = "Enter a real date of birth.";
  }
  return e;
}

export function validatePasswordChange({ currentPassword, password, confirmPassword }) {
  const e = {};
  if (!currentPassword) e.currentPassword = "Please enter your current password.";
  return { ...e, ...validateReset({ password, confirmPassword }) };
}
