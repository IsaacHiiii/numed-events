"use client";

// Stage 2 fake session + event store, kept in localStorage. Stage 6 replaces sessions with Supabase
// login; stage 5 replaces the store with the database. Screens keep the same shapes.

export type Session = { email: string; society: string };

// Fake allowlist until SA sends the real one (stage 6).
export const ALLOWLIST: Record<string, string> = {
  "biomedsoc@numed-example.edu.my": "Biomedical Science Society",
  "sa@numed-example.edu.my": "Student Association",
  "sports@numed-example.edu.my": "Sports Club",
  "welfare@numed-example.edu.my": "Welfare Society",
  "cultural@numed-example.edu.my": "Cultural Society",
  "law@numed-example.edu.my": "Law Society",
};

const SESSION_KEY = "numed_session";

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as Session) : null;
}

export function setSession(session: Session | null) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}
