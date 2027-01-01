// Text and API calls for the admin dashboard (/admin).
// The server decides who is an admin; see ADMIN ROUTES in backend/main.py.
import { AuthError, request } from "./authApi";

const BASE = `${import.meta.env.VITE_API_URL}/api/admin`;

export const getOverview = (token) => request("/overview", { token, base: BASE });
export const getApplications = (token) => request("/applications", { token, base: BASE });
export const getHistory = (token) => request("/history", { token, base: BASE });
export const getUsers = (token, params) => request(`/users?${new URLSearchParams(params)}`, { token, base: BASE });
export const decide = (token, userId, action, remarks) =>
  request(`/applications/${userId}/${action}`, { token, base: BASE, body: { remarks } });
export const setBlocked = (token, userId, action, remarks) =>
  request(`/users/${userId}/${action}`, { token, base: BASE, body: { remarks } });

// The proof file needs the login token, so a plain link can't open it.
export async function getDocument(token, userId) {
  let res;
  try {
    res = await fetch(`${BASE}/applications/${userId}/document`, { headers: { Authorization: `Bearer ${token}` } });
  } catch {
    throw new AuthError(0, null);
  }
  if (!res.ok) throw new AuthError(res.status, null);
  return res.blob();
}

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

export const adminText = {
  eyebrow: "Admin",
  title: "Admin dashboard",
  intro: "Verify scholars and manage accounts.",
  loading: "Loading…",
  loadFailed: "Couldn't load this.",
  retry: "Try again",
  notFoundTitle: "Page not found",
  notFoundBody: "The page you are looking for does not exist.",
  home: "Back to home",
  tabsLabel: "Dashboard sections",
  tabs: [
    { value: "overview", label: "Overview" },
    { value: "applications", label: "Scholar applications" },
    { value: "users", label: "Users" },
    { value: "history", label: "History" },
  ],
  stats: {
    pendingApplications: "Waiting for review",
    scholars: "Verified scholars",
    learners: "Active learners",
    blocked: "Blocked accounts",
  },
  noApplications: "No applications are waiting.",
  view: "View document",
  hide: "Hide document",
  approve: "Approve",
  reject: "Reject",
  block: "Block",
  unblock: "Unblock",
  reasonLabel: "Reason (sent to the scholar)",
  blockReasonLabel: "Reason for blocking",
  reasonRequired: "Please give a reason.",
  confirmReject: "Reject application",
  confirmBlock: "Block account",
  cancel: "Cancel",
  searchLabel: "Search by name or email",
  roleLabel: "Role",
  statusLabel: "Status",
  roles: [
    { value: "", label: "All roles" },
    { value: "LEARNER", label: "Learners" },
    { value: "SCHOLAR", label: "Scholars" },
    { value: "ADMIN", label: "Admins" },
  ],
  statuses: [
    { value: "", label: "Any status" },
    { value: "ACTIVE", label: "Active" },
    { value: "PENDING", label: "Pending" },
    { value: "REJECTED", label: "Rejected" },
    { value: "BLOCKED", label: "Blocked" },
  ],
  noUsers: "No users match.",
  previous: "Previous",
  next: "Next",
  pageOf: (from, to, total) => `${from}–${to} of ${total}`,
  noHistory: "Nothing has been done yet.",
  actions: { APPROVE: "approved", REJECT: "rejected", BLOCK: "blocked", UNBLOCK: "unblocked" },
  fields: {
    highestQualification: "Qualification",
    institution: "Institution",
    fieldOfStudy: "Field",
    yearsExperience: "Years teaching",
    currentPosition: "Position",
    referenceName: "Reference",
    referenceContact: "Reference contact",
    submittedAt: "Sent",
  },
};
