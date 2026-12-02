"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORY_STYLES, POSTER_COLOURS, type Event } from "@/lib/events";
import { getAdminSession, setAdminSession, type AdminSession } from "@/lib/session";
import { loadAdminEventsAction, submitEventAction } from "@/app/actions";

type Tab = "Pending" | "Approved" | "Rejected";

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

function ago(iso: string): string {
  const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [session, setSessionState] = useState<AdminSession | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("Pending");
  const [events, setEvents] = useState<Event[]>([]);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    setEvents(await loadAdminEventsAction());
  }

  useEffect(() => {
    const s = getAdminSession();
    if (!s) {
      router.replace("/admin/login");
      return;
    }
    setSessionState(s);
    refresh();
    setReady(true);
  }, [router]);

  async function approve(id: string) {
    const ev = events.find((e) => e.id === id);
    if (!ev) return;
    await submitEventAction({ ...ev, status: "Approved", rejectionReason: undefined });
    refresh();
  }

  async function sendRejection() {
    const ev = events.find((e) => e.id === rejectingId);
    if (!ev) return;
    if (!reason.trim()) {
      setError("Write a short reason so the society knows what to fix.");
      return;
    }
    await submitEventAction({ ...ev, status: "Rejected", rejectionReason: reason.trim() });
    setRejectingId(null);
    setReason("");
    setError("");
    refresh();
  }

  if (!ready || !session) return null;

  const counts = {
    Pending: events.filter((e) => e.status === "Pending").length,
    Approved: events.filter((e) => e.status === "Approved").length,
    Rejected: events.filter((e) => e.status === "Rejected").length,
  };
  const shown = events
    .filter((e) => e.status === tab)
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));

  return (
    <div className="mx-auto min-h-screen w-full max-w-[720px]">
      {/* Header */}
      <header className="bg-navy px-5 pt-5 pb-6 text-white">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-90">
            SA Admin
          </p>
          <button
            onClick={() => {
              setAdminSession(null);
              router.push("/");
            }}
            className="rounded-full border border-white/60 px-4 py-2 text-sm font-semibold"
          >
            Log out
          </button>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold">Event approvals</h1>
      </header>

      {/* Tabs */}
      <div className="sticky top-0 z-10 flex border-b border-line bg-white">
        {(["Pending", "Approved", "Rejected"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 border-b-2 px-4 py-4 text-[15px] font-bold ${
              tab === t ? "border-navy text-navy" : "border-transparent text-tertiary"
            }`}
          >
            {t}
            {t === "Pending" && counts.Pending > 0 ? ` · ${counts.Pending}` : ""}
          </button>
        ))}
      </div>

      <main className="space-y-4 px-4 py-5">
        {shown.length === 0 && (
          <p className="rounded-[14px] border border-line bg-white px-4 py-10 text-center text-secondary">
            {tab === "Pending"
              ? "Nothing waiting for review. Good job!"
              : `No ${tab.toLowerCase()} events yet.`}
          </p>
        )}

        {shown.map((e) => (
          <div
            key={e.id}
            className={`rounded-[14px] border bg-white p-4 ${
              e.status === "Rejected" ? "border-[#F4C7C3]" : "border-line-light"
            }`}
          >
            <div className="flex gap-3">
              <div
                className="flex h-[84px] w-[84px] shrink-0 flex-col justify-center rounded-[10px] p-2 text-white"
                style={{ backgroundColor: POSTER_COLOURS[e.category] }}
              >
                <p className="text-[8px] leading-tight font-extrabold uppercase">{e.title}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-sm text-secondary">
                  <span className="truncate">{e.society}</span>· {ago(e.submittedAt)}
                </p>
                <h2 className="text-lg leading-snug font-bold text-ink">{e.title}</h2>
                <p className="mt-0.5 text-[15px] text-secondary">
                  {dayLabel(e.date)} · {time12(e.startTime)} · {e.venue}
                </p>
                <span
                  className="mt-1 inline-block rounded-md px-2 py-1 text-xs font-semibold"
                  style={{
                    color: CATEGORY_STYLES[e.category].text,
                    backgroundColor: CATEGORY_STYLES[e.category].bg,
                  }}
                >
                  {e.category}
                </span>
              </div>
            </div>

            {rejectingId === e.id ? (
              <>
                <p className="mt-4 font-bold">Reason for rejecting (sent to the society)</p>
                <textarea
                  value={reason}
                  onChange={(ev2) => setReason(ev2.target.value)}
                  rows={3}
                  placeholder="e.g. Date clashes with exam week. Please choose another date."
                  className="mt-2 w-full rounded-[12px] border border-line px-4 py-3 text-[15px] outline-none focus:border-navy"
                />
                {error && (
                  <p className="mt-2 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
                    {error}
                  </p>
                )}
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={sendRejection}
                    className="flex-1 rounded-[12px] bg-[#B42318] py-3 font-bold text-white"
                  >
                    Send rejection
                  </button>
                  <button
                    onClick={() => {
                      setRejectingId(null);
                      setReason("");
                      setError("");
                    }}
                    className="rounded-[12px] border border-line px-6 py-3 font-bold text-ink"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                {e.status === "Rejected" && e.rejectionReason && (
                  <p className="mt-3 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
                    <span className="font-bold">Reason sent:</span> {e.rejectionReason}
                  </p>
                )}
                {tab === "Pending" && (
                  <div className="mt-3 flex gap-3">
                    <button
                      onClick={() => approve(e.id)}
                      className="flex-1 rounded-[12px] bg-navy py-3 font-bold text-white"
                    >
                      Approve
                    </button>
                    <Link
                      href={`/add-event?edit=${e.id}`}
                      className="rounded-[12px] border border-line px-6 py-3 font-bold text-ink"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => setRejectingId(e.id)}
                      className="rounded-[12px] border border-[#F4C7C3] px-6 py-3 font-bold text-[#B42318]"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </main>
    </div>
  );
}
