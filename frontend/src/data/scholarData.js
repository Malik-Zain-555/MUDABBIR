// Text and API calls for the scholar verification page (/scholar-application).
// The checks match the SCHOLAR ROUTES in backend/main.py.
import { request } from "./authApi";

const BASE = `${import.meta.env.VITE_API_URL}/api/scholar`;

export const getApplication = (token) => request("/application", { token, base: BASE });
export const sendApplication = (token, formData) => request("/application", { token, base: BASE, body: formData });

export const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024;
export const DOCUMENT_ACCEPT = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

export const scholarFields = [
  { name: "highestQualification", label: "Highest qualification", max: 100, required: true, placeholder: "e.g. Shahadat-ul-Alamiyyah, PhD Islamic Studies" },
  { name: "institution", label: "Institution", max: 200, required: true, placeholder: "University, Wifaq or madrasah" },
  { name: "fieldOfStudy", label: "Field of study", max: 150, required: true, placeholder: "e.g. Tafsir, Fiqh, Hadith" },
  { name: "yearsExperience", label: "Years of teaching experience", type: "number", required: true, placeholder: "0" },
  { name: "currentPosition", label: "Current position", max: 150, required: true, placeholder: "e.g. Lecturer, Imam and Khateeb" },
  { name: "referenceName", label: "Reference name (optional)", max: 100, placeholder: "Someone who can confirm your work" },
  { name: "referenceContact", label: "Reference phone or email (optional)", max: 150 },
];

export const scholarText = {
  eyebrow: "Scholar",
  title: "Scholar verification",
  intro: "Mudabbir checks every scholar before they can work on its content.",
  loading: "Loading your application…",
  loadFailed: "Couldn't load your application.",
  retry: "Try again",
  loggedOutTitle: "Log in to continue",
  loggedOutBody: "Log in to see your scholar application.",
  loggedOutCta: "Log in",
  notFoundTitle: "Page not found",
  notFoundBody: "There is nothing here for your account.",
  home: "Back to home",
  formTitle: "Your qualification",
  formIntro: "Only Mudabbir's admins can see what you send.",
  documentLabel: "Degree or sanad",
  documentHint: "PDF, JPG or PNG, up to 5 MB.",
  documentMissing: "Please choose your degree or sanad.",
  documentBig: "The file is larger than 5 MB.",
  required: "Please fill this in.",
  years: "Enter a whole number from 0 to 80.",
  submit: "Send for verification",
  busy: "Sending…",
  reviewTitle: "Your application is under review",
  reviewBody: "An admin will check it. You will get an email with the decision.",
  rejectedTitle: "Your application was not approved",
  rejectedBody: "Fix the problem below and send it again.",
  approvedTitle: "You are a verified scholar",
  approvedBody: "Your account has been approved. Scholar tools are coming soon.",
  change: "Change and send again",
  sentFile: "File sent",
};

export function validateApplication(values, file) {
  const e = {};
  for (const f of scholarFields) {
    if (f.required && !String(values[f.name]).trim()) e[f.name] = scholarText.required;
  }
  const years = Number(values.yearsExperience);
  if (!e.yearsExperience && !(Number.isInteger(years) && years >= 0 && years <= 80)) e.yearsExperience = scholarText.years;
  if (!file) e.document = scholarText.documentMissing;
  else if (file.size > MAX_DOCUMENT_BYTES) e.document = scholarText.documentBig;
  return e;
}
