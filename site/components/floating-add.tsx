"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSession, type Session } from "@/lib/session";

export function FloatingAddEvent() {
  const [session, setSession] = useState<Session | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setSession(getSession());
    // Re-check on both focus (desktop) and pageshow (bfcache restores on phone back-gesture)
    const onFocus = () => setSession(getSession());
    const onShow = () => setSession(getSession());
    window.addEventListener("focus", onFocus);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pageshow", onShow);
    };
  }, [pathname]);

  if (!session || pathname?.startsWith("/societies")) return null;

  return (
    <a
      href="/add-event"
      className="fixed right-4 bottom-6 z-20 flex items-center gap-2 rounded-full bg-navy px-5 py-4 font-bold text-white shadow-lg"
    >
      <span className="text-2xl leading-none">+</span> Add event
    </a>
  );
}
