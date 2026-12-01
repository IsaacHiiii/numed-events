"use client";

import { useEffect, useState } from "react";
import { getSession, type Session } from "@/lib/session";

export function FloatingAddEvent() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    setSession(getSession());
    const onFocus = () => setSession(getSession());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  if (!session) return null;

  return (
    <a
      href="/add-event"
      className="fixed right-4 bottom-6 z-20 flex items-center gap-2 rounded-full bg-navy px-5 py-4 font-bold text-white shadow-lg"
    >
      <span className="text-2xl leading-none">+</span> Add event
    </a>
  );
}
