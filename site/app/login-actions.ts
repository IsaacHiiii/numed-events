"use server";

// Login actions: check allowlist (Supabase tables), create + email a 6-digit code,
// verify it. Demo accounts skip the email and use the fixed code (Isaac, stage 6).

import { revalidatePath } from "next/cache";
import {
  DEMO_CODE,
  clearLoginCode,
  createLoginCode,
  lookupAdmin,
  lookupSociety,
  sendCodeEmail,
  verifyLoginCode,
} from "@/lib/auth";

export type LoginResult =
  | { ok: true; sentEmail: true; demo: false }
  | { ok: true; sentEmail: false; demo: true }
  | { ok: false; error: string };

export async function requestSocietyCodeAction(email: string): Promise<LoginResult> {
  const normalized = email.trim().toLowerCase();
  const society = await lookupSociety(normalized);
  if (!society) {
    return { ok: false, error: "This isn't a registered society email. Contact the Student Association to be added." };
  }
  const isDemo = normalized === "demo@example.edu.my";
  if (isDemo) return { ok: true, sentEmail: false, demo: true };
  return sendCode(normalized);
}

export async function requestAdminCodeAction(email: string): Promise<LoginResult> {
  const normalized = email.trim().toLowerCase();
  const admin = await lookupAdmin(normalized);
  if (!admin) {
    return { ok: false, error: "This isn't an SA admin email. Contact the Student Association lead to be added." };
  }
  const isDemo = normalized === "sa-demo@example.edu.my";
  if (isDemo) return { ok: true, sentEmail: false, demo: true };
  return sendCode(normalized);
}

async function sendCode(normalized: string): Promise<LoginResult> {
  const result = await createLoginCode(normalized);
  if (!result.ok) {
    return { ok: false, error: `Too many codes requested. Try again in ${result.retryInMinutes} minutes.` };
  }
  try {
    await sendCodeEmail(normalized, result.code);
  } catch {
    return { ok: false, error: "Couldn't send the email right now. Please try again in a minute." };
  }
  return { ok: true, sentEmail: true, demo: false };
}

export async function verifySocietyCodeAction(
  email: string,
  code: string
): Promise<{ ok: true; society: string } | { ok: false; error: string }> {
  const normalized = email.trim().toLowerCase();
  const society = await lookupSociety(normalized);
  if (!society) return { ok: false, error: "This email isn't registered." };
  const isDemo = normalized === "demo@example.edu.my";
  const valid = isDemo ? code === DEMO_CODE : await verifyLoginCode(normalized, code);
  if (!valid) return { ok: false, error: "That code isn't right (or it expired). Check it and try again." };
  if (!isDemo) await clearLoginCode(normalized);
  return { ok: true, society: society.name };
}

export async function verifyAdminCodeAction(
  email: string,
  code: string
): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  const normalized = email.trim().toLowerCase();
  const admin = await lookupAdmin(normalized);
  if (!admin) return { ok: false, error: "This email isn't registered." };
  const isDemo = normalized === "sa-demo@example.edu.my";
  const valid = isDemo ? code === DEMO_CODE : await verifyLoginCode(normalized, code);
  if (!valid) return { ok: false, error: "That code isn't right (or it expired). Check it and try again." };
  if (!isDemo) await clearLoginCode(normalized);
  return { ok: true, name: admin.name };
}
