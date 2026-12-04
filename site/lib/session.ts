"use client";

// Stage 2 fake session + event store, kept in localStorage. Stage 6 replaces sessions with Supabase
// login; stage 5 replaces the store with the database. Screens keep the same shapes.

export type Session = { email: string; society: string };

// Fake allowlist until SA sends the real one (stage 6).
// The first entry is the always-works demo account for testing.
export const ALLOWLIST: Record<string, string> = {
  "demo@example.edu.my": "Demo Society",
  "biomedsoc@numed-example.edu.my": "Biomedical Science Society",
  "sa@numed-example.edu.my": "Student Association",
  "sports@numed-example.edu.my": "Sports Club",
  "welfare@numed-example.edu.my": "Welfare Society",
  "cultural@numed-example.edu.my": "Cultural Society",
  "law@numed-example.edu.my": "Law Society",
};

const SESSION_KEY = "numed_session";

// SA admin emails until SA sends the real list (stage 6).
// The first entry is the always-works demo admin account for testing.
export const ADMINS: Record<string, string> = {
  "sa-demo@example.edu.my": "SA Demo Admin",
  "admin1@numed-example.edu.my": "SA Admin 1",
  "admin2@numed-example.edu.my": "SA Admin 2",
  "sa@numed-example.edu.my": "Student Association",
};

export type AdminSession = { email: string; name: string };

const ADMIN_KEY = "numed_admin_session";

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(ADMIN_KEY);
  return raw ? (JSON.parse(raw) as AdminSession) : null;
}

export function setAdminSession(session: AdminSession | null) {
  if (session) localStorage.setItem(ADMIN_KEY, JSON.stringify(session));
  else localStorage.removeItem(ADMIN_KEY);
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as Session) : null;
}

export function setSession(session: Session | null) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}
