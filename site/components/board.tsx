"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CATEGORY_STYLES, EVENTS, POSTER_COLOURS, type Category, type Event } from "@/lib/events";
import { getAllEvents } from "@/lib/store";
import { getSession, type Session } from "@/lib/session";
import { FloatingAddEvent } from "@/components/floating-add";

const FILTERS: {
  id: string;
  label: string;
  categories?: Category[];
  society?: string;
}[] = [
  { id: "all", label: "All" },
  { id: "week", label: "This week" },
  { id: "sa", label: "By SA", society: "Student Association" },
  { id: "academic", label: "Academic", categories: ["Academic"] },
  { id: "sports", label: "Sports", categories: ["Sports"] },
  { id: "cultural", label: "Cultural", categories: ["Cultural"] },
  { id: "career", label: "Career", categories: ["Career"] },
  { id: "welfare", label: "Welfare", categories: ["Welfare"] },
];

// "This week" = the Monday–Sunday week containing today (Decision Q9).
function startOfWeek(now: Date): Date {
  const d = new Date(now);
  const day = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

// "Moved from" note expires 3 days after the resubmission (Decision 21).
function isRecentReschedule(e: Event): boolean {
  return Date.now() - new Date(e.submittedAt).getTime() < 3 * 24 * 60 * 60 * 1000;
}

function isUpcoming(e: Event, now: Date): boolean {
  const end = e.endTime ?? e.startTime;
  const eventEnd = new Date(`${e.date}T${end}:00+08:00`);
  return eventEnd.getTime() > now.getTime();
}

function time12(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ampm}`;
}

function dayLabel(dateStr: string): { weekday: string; rest: string } {
  const d = new Date(`${dateStr}T12:00:00+08:00`);
  const weekday = d.toLocaleDateString("en-GB", { weekday: "long", timeZone: "Asia/Kuala_Lumpur" });
  const rest = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kuala_Lumpur" });
  return { weekday, rest };
}

function initials(society: string): string {
  const words = society.split(" ").filter((w) => w[0] === w[0]?.toUpperCase());
  return (words[0]?.[0] ?? "") + (words[1]?.[0] ?? "");
}

export default function Board() {
  const [filter, setFilter] = useState("all");
  const [liveEvents, setLiveEvents] = useState<Event[]>(EVENTS);
  const [boardSession, setBoardSession] = useState<Session | null>(null);

  // Pick up events submitted/edited in the demo store (stage 2), and the login session.
  useEffect(() => {
    const stored = getAllEvents();
    if (stored.length) {
      const byId = new Map(EVENTS.map((e) => [e.id, e]));
      for (const e of stored) byId.set(e.id, e);
      setLiveEvents([...byId.values()]);
    }
    setBoardSession(getSession());
    const onFocus = () => setBoardSession(getSession());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const shown = useMemo(() => {
    const now = new Date();
    const weekStart = startOfWeek(now);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 7);
    const active = FILTERS.find((f) => f.id === filter);

    return liveEvents.filter((e) => {
      if (e.status !== "Approved" && e.status !== "Cancelled") return false;
      if (!isUpcoming(e, now)) return false;
      if (active?.categories && !active.categories.includes(e.category)) return false;
      if (active?.society && e.society !== active.society) return false;
      if (filter === "week") {
        const d = new Date(`${e.date}T12:00:00+08:00`);
        if (d < weekStart || d >= weekEnd) return false;
      }
      return true;
    }).sort((a, b) => `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`));
  }, [filter, liveEvents]);

  // Group by day for the "Thursday / 3 Dec" headings.
  const byDay = useMemo(() => {
    const map = new Map<string, Event[]>();
    for (const e of shown) {
      if (!map.has(e.date)) map.set(e.date, []);
      map.get(e.date)!.push(e);
    }
    return [...map.entries()];
  }, [shown]);

  return (
    <div className="mx-auto w-full max-w-[720px] pb-8">
      {/* Header */}
      <header className="bg-navy px-5 pt-6 pb-7 text-white">
        <div className="flex items-start justify-between">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-90">
            NUMed Student&nbsp;Association
          </p>
          {boardSession ? (
            <Link
              href="/my-events"
              className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-navy"
            >
              My events
            </Link>
          ) : (
            <Link
              href="/societies"
              className="shrink-0 whitespace-nowrap rounded-full border border-white/60 px-4 py-2 text-sm font-semibold"
            >
              For societies
            </Link>
          )}
        </div>
        <h1 className="mt-3 text-3xl font-extrabold">NUMed Events</h1>
      </header>

      {/* List / Calendar tabs (Calendar arrives at stage 8) */}
      <div className="flex border-b border-line bg-white">
        <button className="flex-1 border-b-2 border-navy px-4 py-4 text-[15px] font-bold text-navy">
          List
        </button>
        <button
          disabled
          className="flex-1 border-b-2 border-transparent px-4 py-4 text-[15px] font-semibold text-tertiary"
        >
          Calendar
        </button>
      </div>

      {/* Filter chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line bg-white px-4 py-3">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-navy text-white"
                  : "border border-line bg-white text-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Events grouped by day */}
      <main className="px-4 pt-5">
        {byDay.length === 0 ? (
          <p className="py-16 text-center text-secondary">
            No upcoming events here yet. Check back soon!
          </p>
        ) : (
          byDay.map(([date, events]) => {
            const { weekday, rest } = dayLabel(date);
            return (
              <section key={date} className="mb-6">
                <h2 className="mb-1 text-xl">
                  <span className="font-extrabold text-ink">{weekday}</span>
                  <span className="text-secondary"> / {rest}</span>
                </h2>
                <ul>
                  {events.map((e) => (
                    <li key={e.id} className="border-b border-line-light last:border-b-0">
                      <Link href={`/event/${e.id}`} className="flex gap-3 py-4">
                        <div
                          className="h-[92px] w-[92px] shrink-0 rounded-[10px] p-2.5 text-white"
                          style={{ backgroundColor: POSTER_COLOURS[e.category] }}
                        >
                          <p className="text-[7px] font-semibold tracking-widest uppercase opacity-90">
                            {e.society}
                          </p>
                          <p className="mt-1 text-[10px] leading-[1.15] font-extrabold uppercase">
                            {e.title}
                          </p>
                          <p className="mt-1 text-[7px] font-semibold uppercase opacity-90">
                            {dayLabel(e.date).rest} · {time12(e.startTime)}
                          </p>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="flex min-w-0 items-center gap-1.5 text-sm text-secondary">
                              <span
                                className="rounded px-1 py-0.5 text-[10px] font-bold uppercase"
                                style={{
                                  color: CATEGORY_STYLES[e.category].text,
                                  backgroundColor: CATEGORY_STYLES[e.category].bg,
                                }}
                              >
                                {initials(e.society)}
                              </span>
                              <span className="truncate">{e.society}</span>
                            </p>
                            <span
                              className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold"
                              style={{
                                color: CATEGORY_STYLES[e.category].text,
                                backgroundColor: CATEGORY_STYLES[e.category].bg,
                              }}
                            >
                              {e.category}
                            </span>
                          </div>
                          <h3 className="mt-1 text-lg leading-snug font-bold text-ink">
                            {e.title}
                          </h3>
                          {e.status === "Cancelled" ? (
                            <p className="mt-1 text-sm font-semibold text-[#B42318]">
                              Cancelled
                            </p>
                          ) : (
                            <>
                              <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M12 7v5l3 2" />
                                </svg>
                                {time12(e.startTime)}
                              </p>
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                                <path d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11Z" />
                                <circle cx="12" cy="10" r="2.5" />
                              </svg>
                              {e.venue}
                            </p>
                            {e.rescheduledFrom && isRecentReschedule(e) && (
                              <p className="mt-1 text-sm font-semibold text-[#8A4B00]">
                                Moved from {dayLabel(e.rescheduledFrom).rest}
                              </p>
                            )}
                            </>
                          )}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        )}

        {/* One-line privacy note (Decision Q16) */}
        <p className="mt-8 border-t border-line-light pt-4 text-xs text-tertiary">
          This site stores event details and society contact emails only. No student data is
          collected. Questions? Contact the Student Association.
        </p>
      </main>

      <FloatingAddEvent />
    </div>
  );
}
