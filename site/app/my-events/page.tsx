"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { POSTER_COLOURS, type Event } from "@/lib/events";
import { getSession, setSession, type Session } from "@/lib/session";
import {
  deleteEventAction,
  loadMyEventsAction,
  submitEventAction,
} from "@/app/actions";

const BADGE_STYLES: Record<string, string> = {
  Rejected: "text-[#B42318] bg-[#FDECEC]",
  Pending: "text-[#8A4B00] bg-[#FCEFD9]",
  Live: "text-[#1F6B40] bg-[#E1F3E8]",
  Cancelled: "text-[#4A5468] bg-[#EDF0F4]",
};

function dayLabel(dateStr: string): string {
  return new Date(`${dateStr}T12:00:00+08:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kuala_Lumpur",
  });
}

function time12(t: string): string {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
}

export default function MyEvents() {
  const router = useRouter();
  const [session, setSessionState] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/societies");
      return;
    }
    setSessionState(s);
    loadMyEventsAction(s.society).then(setEvents).finally(() => setReady(true));
  }, [router]);

  // Pending events were never public, so "cancelling" one just deletes it.
  // Approved events get a Cancelled status instead (Decision Q13/Q15).
  async function cancelEvent(ev: Event) {
    const message =
      ev.status === "Pending"
        ? `Delete "${ev.title}"? It hasn't been announced yet, so it will be removed completely.`
        : `Cancel "${ev.title}"? Students will see it as Cancelled on the board.`;
    if (!confirm(message)) return;
    setBusy(true);
    try {
      if (ev.status === "Pending") await deleteEventAction(ev.id);
      else await submitEventAction({ ...ev, status: "Cancelled" });
      setEvents(await loadMyEventsAction(session!.society));
    } finally {
      setBusy(false);
    }
  }

  if (!ready || !session) return null;

  const mine = events
    .filter((e) => e.society === session.society)
    .sort((a, b) => `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`));

  return (
    <div className="mx-auto min-h-screen w-full max-w-[720px]">
      {/* Header */}
      <header className="bg-navy px-5 pt-5 pb-6 text-white">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Back" className="p-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <button
            onClick={() => {
              setSession(null);
              router.push("/");
            }}
            className="rounded-full border border-white/60 px-4 py-2 text-sm font-semibold"
          >
            Log out
          </button>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FCEFD9] text-sm font-extrabold text-[#8A4B00]">
            {session.society.split(" ").map((w) => w[0]).slice(0, 2).join("")}
          </span>
          <div>
            <h1 className="text-2xl font-extrabold">My events</h1>
            <p className="text-[15px] opacity-90">{session.society}</p>
          </div>
        </div>
      </header>

      <div className="px-4 py-5">
        <Link
          href="/add-event"
          className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
        >
          <span className="text-2xl leading-none">+</span> Add event
        </Link>

        <h2 className="mt-6 text-sm font-bold tracking-[0.12em] text-tertiary uppercase">
          Your events
        </h2>

        <ul className="mt-3 space-y-4">
          {mine.length === 0 && (
            <li className="rounded-[14px] border border-line bg-white px-4 py-10 text-center text-secondary">
              No events yet. Tap "Add event" to submit your first one.
            </li>
          )}
          {mine.map((e) => {
            const badge = e.status === "Approved" ? "Live" : e.status;
            return (
              <li
                key={e.id}
                className={`rounded-[14px] border bg-white p-4 ${
                  e.status === "Rejected" ? "border-[#F4C7C3]" : "border-line-light"
                }`}
              >
                <div className="flex gap-3">
                  <div
                    className="flex h-[72px] w-[72px] shrink-0 flex-col justify-center rounded-[10px] p-2 text-white"
                    style={{ backgroundColor: POSTER_COLOURS[e.category] }}
                  >
                    <p className="text-[8px] leading-tight font-extrabold uppercase">{e.title}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-block rounded-md px-2 py-1 text-xs font-bold ${BADGE_STYLES[badge]}`}
                    >
                      {badge === "Pending" ? "Pending SA approval" : badge}
                    </span>
                    <h3 className="mt-1 text-lg leading-snug font-bold text-ink">{e.title}</h3>
                    <p className="mt-0.5 text-[15px] text-secondary">
                      {dayLabel(e.date)} · {time12(e.startTime)} · {e.venue}
                    </p>
                  </div>
                </div>

                {e.status === "Rejected" && e.rejectionReason && (
                  <p className="mt-3 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
                    <span className="font-bold">SA:</span> {e.rejectionReason}
                  </p>
                )}

                <div className="mt-3 flex gap-3">
                  {e.status === "Rejected" ? (
                    <Link
                      href={`/add-event?edit=${e.id}`}
                      className="flex-1 rounded-[12px] bg-navy py-3 text-center font-bold text-white"
                    >
                      Edit and resubmit
                    </Link>
                  ) : (
                    <>
                      <Link
                        href={`/add-event?edit=${e.id}`}
                        className="flex-1 rounded-[12px] border border-line py-3 text-center font-bold text-ink"
                      >
                        Edit
                      </Link>
                      {e.status === "Approved" && (
                        <>
                          <Link
                            href={`/event/${e.id}`}
                            className="rounded-[12px] border border-line px-4 py-3 text-center font-bold text-ink"
                          >
                            View on board
                          </Link>
                          <button
                            disabled={busy}
                            onClick={() => cancelEvent(e)}
                            className="rounded-[12px] border border-[#F4C7C3] px-4 py-3 text-center font-bold text-[#B42318]"
                          >
                            Cancel event
                          </button>
                        </>
                      )}
                      {e.status === "Pending" && (
                        <button
                          disabled={busy}
                          onClick={() => cancelEvent(e)}
                          className="flex-1 rounded-[12px] border border-[#F4C7C3] py-3 text-center font-bold text-[#B42318]"
                        >
                          Delete event
                        </button>
                      )}
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
