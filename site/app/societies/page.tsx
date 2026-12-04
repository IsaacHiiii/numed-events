"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ALLOWLIST, setSession } from "@/lib/session";

export default function SocietyLogin() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  // Fake fixed code until real email codes arrive at stage 6.
  const fakeCode = "482913";

  function sendCode() {
    const normalized = email.trim().toLowerCase();
    if (!ALLOWLIST[normalized]) {
      setError("This isn't a registered society email. Contact the Student Association to be added.");
      return;
    }
    setError("");
    setStep("code");
    // shortcut: no email is actually sent in stage 2; the code is shown on screen, stage 6 emails it
  }

  function login(finalCode?: string) {
    if ((finalCode ?? code.join("")) !== fakeCode) {
      setError("That code isn't right. Check it and try again.");
      return;
    }
    setError("");
    setSession({ email: email.trim().toLowerCase(), society: ALLOWLIST[email.trim().toLowerCase()] });
    router.push("/my-events");
  }

  function onCodeChange(i: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    if (digit && i < 5) document.getElementById(`code-${i + 1}`)?.focus();
    if (next.every((d) => d !== "")) login(next.join(""));
  }

  function onCodeKeyDown(i: number, key: string) {
    if (key === "Backspace" && !code[i] && i > 0) {
      document.getElementById(`code-${i - 1}`)?.focus();
    }
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-[720px] bg-white">
      <div className="border-b border-line px-4 py-4">
        <Link href="/" className="text-ink" aria-label="Back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      </div>

      <div className="px-5 py-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-navy text-white">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M16.5 15.5c2.6.3 4.4 1.7 5 4.5" />
          </svg>
        </div>

        {step === "email" ? (
          <>
            <h1 className="mt-5 text-3xl font-extrabold">For societies</h1>
            <p className="mt-2 text-lg text-secondary">
              Log in with your society's official email to add and manage events.
            </p>

            <label htmlFor="email" className="mt-8 block font-bold">
              Society email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@example.edu.my"
              className="mt-2 w-full rounded-[12px] border border-line px-4 py-3.5 text-lg outline-none focus:border-navy"
            />
            {error && (
              <p className="mt-3 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
                {error}
              </p>
            )}
            <button
              onClick={sendCode}
              className="mt-5 w-full rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
            >
              Email me a login code
            </button>
            <p className="mt-4 rounded-[12px] bg-page px-4 py-3 text-sm text-secondary">
              <span className="font-bold text-ink">Demo accounts:</span>{" "}
              <span className="font-semibold text-ink">demo@example.edu.my</span> (Demo Society) or{" "}
              <span className="font-semibold text-ink">biomedsoc@numed-example.edu.my</span> · code{" "}
              <span className="font-bold text-ink">482913</span>
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-5 text-3xl font-extrabold">Check your email</h1>
            <p className="mt-2 text-lg text-secondary">
              We sent a 6-digit code to <span className="font-bold text-ink">{email.trim().toLowerCase()}</span>. It
              expires in 10 minutes.
            </p>

            <label className="mt-8 block font-bold">Login code</label>
            <div className="mt-2 flex gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  id={`code-${i}`}
                  inputMode="numeric"
                  autoFocus={i === 0}
                  value={digit}
                  onChange={(e) => onCodeChange(i, e.target.value)}
                  onKeyDown={(e) => onCodeKeyDown(i, e.key)}
                  className="h-14 w-full rounded-[12px] border border-line text-center text-2xl font-bold outline-none focus:border-navy"
                />
              ))}
            </div>
            {error && (
              <p className="mt-3 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
                {error}
              </p>
            )}
            {/* shortcut: demo code shown on screen; stage 6 sends real codes by email */}
            <p className="mt-4 rounded-[12px] bg-[#FCEFD9] px-4 py-3 text-[15px] text-[#8A4B00]">
              <span className="font-bold">Demo only:</span> no email is sent yet. The code is{" "}
              <span className="font-bold">{fakeCode}</span> (real email codes arrive in stage 6).
            </p>
            <button
              onClick={() => login()}
              className="mt-5 w-full rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
            >
              Log in
            </button>

            <div className="mt-6 flex items-start gap-3 rounded-[12px] bg-page px-4 py-4 text-[15px] text-secondary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 shrink-0">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
              <p>
                Can't find it? Check your <span className="font-bold">Junk</span> folder.{" "}
                <button onClick={() => sendCode()} className="font-semibold text-navy underline">
                  Send a new code
                </button>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
