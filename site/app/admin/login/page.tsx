"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ADMINS, setAdminSession } from "@/lib/session";

// Same fake two-step login as the society flow; real email codes arrive at stage 6.
const FAKE_CODE = "482913";

export default function AdminLogin() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));

  function sendCode() {
    if (!ADMINS[email.trim().toLowerCase()]) {
      setError("This isn't an SA admin email. Contact the Student Association lead to be added.");
      return;
    }
    setError("");
    setStep("code");
  }

  function login(finalCode?: string) {
    if ((finalCode ?? code.join("")) !== FAKE_CODE) {
      setError("That code isn't right. Check it and try again.");
      return;
    }
    setError("");
    setAdminSession({ email: email.trim().toLowerCase(), name: ADMINS[email.trim().toLowerCase()] });
    router.push("/admin");
  }

  function onCodeChange(i: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    if (digit && i < 5) document.getElementById(`admin-code-${i + 1}`)?.focus();
    if (next.every((d) => d !== "")) login(next.join(""));
  }

  function onCodeKeyDown(i: number, key: string) {
    if (key === "Backspace" && !code[i] && i > 0) {
      document.getElementById(`admin-code-${i - 1}`)?.focus();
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
            <path d="M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>

        {step === "email" ? (
          <>
            <h1 className="mt-5 text-3xl font-extrabold">SA admin</h1>
            <p className="mt-2 text-lg text-secondary">
              Log in with your SA admin email to approve events.
            </p>

            <label htmlFor="admin-email" className="mt-8 block font-bold">
              SA admin email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sa-demo@example.edu.my"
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
              <span className="font-bold text-ink">Demo account:</span>{" "}
              <span className="font-semibold text-ink">sa-demo@example.edu.my</span> (SA Demo Admin)
              or <span className="font-semibold text-ink">admin1@numed-example.edu.my</span> · code{" "}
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
                  id={`admin-code-${i}`}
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
            <button
              onClick={() => login()}
              className="mt-5 w-full rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
            >
              Log in
            </button>
            <p className="mt-4 rounded-[12px] bg-[#FCEFD9] px-4 py-3 text-[15px] text-[#8A4B00]">
              <span className="font-bold">Demo only:</span> no email is sent yet. The code is{" "}
              <span className="font-bold">{FAKE_CODE}</span> (real email codes arrive in stage 6).
            </p>
          </>
        )}
      </div>
    </div>
  );
}
