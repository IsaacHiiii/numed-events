import { notFound } from "next/navigation";
import { CATEGORY_STYLES, POSTER_COLOURS } from "@/lib/events";
import { fetchEvent } from "@/lib/db";

export const dynamic = "force-dynamic";

function time12(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ampm}`;
}

// Google Calendar link built from the event, pinned to Malaysia time (UTC+8).
function googleCalendarUrl(ev: { date: string; startTime: string; endTime?: string; title: string; society: string; fee?: string; venue: string }): string {
  const start = ev.date.replace(/-/g, "") + "T" + ev.startTime.replace(":", "") + "00";
  const end = ev.date.replace(/-/g, "") + "T" + (ev.endTime ?? ev.startTime).replace(":", "") + "00";
  const details = `${ev.society}${ev.fee ? ` · ${ev.fee}` : ""}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${start}/${end}`,
    details,
    location: ev.venue,
    ctz: "Asia/Kuala_Lumpur",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function initials(society: string): string {
  const words = society.split(" ").filter((w) => w[0] === w[0]?.toUpperCase());
  return (words[0]?.[0] ?? "") + (words[1]?.[0] ?? "");
}

export default async function EventPage({ params }: PageProps<"/event/[id]">) {
  const { id } = await params;
  const ev = await fetchEvent(id);
  // fetchEvent only returns approved/cancelled events: pending stays invisible.
  if (!ev || (ev.status !== "Approved" && ev.status !== "Cancelled")) notFound();

  const date = new Date(`${ev.date}T12:00:00+08:00`);
  const longDate = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  });
  const cat = CATEGORY_STYLES[ev.category];
  const rescheduledRecently =
    ev.rescheduledFrom &&
    ev.status !== "Cancelled" &&
    Date.now() - new Date(ev.submittedAt).getTime() < 3 * 24 * 60 * 60 * 1000;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[720px] flex-col bg-white">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
        <a href="/" className="p-1 text-ink" aria-label="Back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </a>
        <span className="font-bold">Event</span>
        <span className="w-6" />
      </div>

      <main className="flex-1 px-4 pt-5 pb-32">
        {ev.status === "Cancelled" && (
          <p className="mb-4 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-sm font-semibold text-[#B42318]">
            This event has been cancelled.
          </p>
        )}
        {rescheduledRecently && (
          <p className="mb-4 rounded-[12px] bg-[#FCEFD9] px-4 py-3 text-sm font-semibold text-[#8A4B00]">
            This event was moved from{" "}
            {new Date(`${ev.rescheduledFrom}T12:00:00+08:00`).toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
              timeZone: "Asia/Kuala_Lumpur",
            })}
            .
          </p>
        )}

        {/* Full poster */}
        <div
          className="flex aspect-[3/4] w-full flex-col justify-between rounded-[14px] p-6 text-white"
          style={{ backgroundColor: POSTER_COLOURS[ev.category] }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase opacity-90">
            {ev.society} presents
          </p>
          <p className="text-4xl leading-tight font-extrabold uppercase">{ev.title}</p>
          <p className="text-sm font-bold uppercase opacity-95">
            {date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kuala_Lumpur" })} ·{" "}
            {time12(ev.startTime)} · {ev.venue}
          </p>
        </div>

        <span
          className="mt-4 inline-block rounded-lg px-3 py-1.5 text-sm font-semibold"
          style={{ color: cat.text, backgroundColor: cat.bg }}
        >
          {ev.category}
        </span>
        <h1 className="mt-3 text-3xl leading-tight font-extrabold">{ev.title}</h1>
        <p className="mt-2 flex items-center gap-2 text-[15px] text-secondary">
          <span
            className="rounded px-1.5 py-0.5 text-[11px] font-bold uppercase"
            style={{ color: cat.text, backgroundColor: cat.bg }}
          >
            {initials(ev.society)}
          </span>
          By {ev.society}
        </p>

        {/* Details box */}
        <div className="mt-5 space-y-3.5 rounded-[12px] bg-page p-4 text-[15px]">
          <p className="flex items-center gap-3 font-semibold text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            {longDate}
          </p>
          <p className="flex items-center gap-3 text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {time12(ev.startTime)}
            {ev.endTime ? ` – ${time12(ev.endTime)}` : ""}
          </p>
          <p className="flex items-center gap-3 text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0">
              <path d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {ev.venue}
          </p>
          {ev.fee && (
            <p className="flex items-center gap-3 text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {ev.fee}
            </p>
          )}
          {!ev.registration && (
            <p className="flex items-center gap-3 font-semibold text-[#1F6B40]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
              No registration needed: just turn up
            </p>
          )}
        </div>

        {/* About */}
        <section className="mt-6">
          <h2 className="text-lg font-bold">About</h2>
          <p className="mt-2 leading-relaxed text-secondary">{ev.description}</p>
        </section>
      </main>

      {/* Bottom bar */}
      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white">
        <div className="mx-auto flex w-full max-w-[720px] gap-3 px-4 py-3.5">
          {ev.registration && ev.status === "Approved" && (
            <a
              href={ev.registration}
              target="_blank"
              rel="noreferrer"
              className="flex-1 rounded-[14px] bg-navy px-4 py-3 text-center text-white"
            >
              <span className="flex items-center justify-center gap-1.5 text-[15px] font-bold">
                Register
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 5h5v5M19 5l-8 8M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4" />
                </svg>
              </span>
              <span className="text-xs opacity-80">Opens Google Form</span>
            </a>
          )}
          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className={`rounded-[14px] border border-line px-4 py-3 text-center text-[15px] font-bold text-navy ${ev.registration ? "flex-1" : "flex-1 bg-navy text-white border-navy"}`}
          >
            <span className="flex items-center justify-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4M12 13v6M9 16h6" />
              </svg>
              Add to calendar
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
