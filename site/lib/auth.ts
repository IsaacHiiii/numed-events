import { createClient } from "@supabase/supabase-js";

function serverClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(url, key, { auth: { persistSession: false } });
}

// Fixed code for the always-works demo accounts (Isaac's request, stage 6).
export const DEMO_CODE = "482913";

export async function lookupSociety(email: string) {
  const { data } = await serverClient()
    .from("societies")
    .select("email, name")
    .eq("email", email)
    .maybeSingle();
  return data ?? null;
}

export async function lookupAdmin(email: string) {
  const { data } = await serverClient()
    .from("admins")
    .select("email, name")
    .eq("email", email)
    .maybeSingle();
  return data ?? null;
}

function newCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Generate + store a code for this email, then hand it to the caller to email out.
// Rate limit: max 3 resends per 15 minutes (Decision Q18).
export async function createLoginCode(
  email: string
): Promise<{ ok: true; code: string } | { ok: false; retryInMinutes: number }> {
  const client = serverClient();
  const { data: existing } = await client
    .from("login_codes")
    .select("sent_count, first_sent_at")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    const elapsedMs = Date.now() - new Date(existing.first_sent_at).getTime();
    if (existing.sent_count >= 3 && elapsedMs < 15 * 60 * 1000) {
      return { ok: false, retryInMinutes: Math.ceil((15 * 60 * 1000 - elapsedMs) / 60000) };
    }
    if (elapsedMs >= 15 * 60 * 1000) {
      // Window expired: start a fresh one.
      await client.from("login_codes").upsert({
        email,
        code: newCode(),
        sent_count: 1,
        first_sent_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    } else {
      await client
        .from("login_codes")
        .update({ code: newCode(), sent_count: existing.sent_count + 1, updated_at: new Date().toISOString() })
        .eq("email", email);
    }
  } else {
    await client.from("login_codes").insert({ email, code: newCode() });
  }

  const { data: row } = await client.from("login_codes").select("code").eq("email", email).single();
  if (!row) throw new Error("login code row missing after upsert");
  return { ok: true, code: row.code };
}

// Check a submitted code. Codes expire 10 minutes after they were last sent.
export async function verifyLoginCode(email: string, code: string): Promise<boolean> {
  const { data } = await serverClient()
    .from("login_codes")
    .select("code, updated_at")
    .eq("email", email)
    .maybeSingle();
  if (!data) return false;
  const ageMs = Date.now() - new Date(data.updated_at).getTime();
  if (ageMs > 10 * 60 * 1000) return false;
  return data.code === code;
}

export async function clearLoginCode(email: string) {
  await serverClient().from("login_codes").delete().eq("email", email);
}

// Send the login-code email via Resend. Server-side only; key stays in env.
export async function sendCodeEmail(to: string, code: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "NUMed Events <onboarding@resend.dev>",
      to: [to],
      subject: `Your NUMed Events login code: ${code}`,
      text: `Your login code is ${code}.\n\nIt expires in 10 minutes. If you didn't request it, you can ignore this email.\n\n— NUMed Events`,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend failed (${res.status}): ${body}`);
  }
}
