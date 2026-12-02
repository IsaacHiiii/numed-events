"use client";

// Stage 2: the "AI reading" is faked with a short delay and prefilled sample values.
// Stage 7 swaps in the real ILMU API call; the screens stay the same.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORY_STYLES, POSTER_COLOURS, type Category, type Event } from "@/lib/events";
import { getSession, type Session } from "@/lib/session";
import { loadEventForEditAction, submitEventAction } from "@/app/actions";

const CATEGORIES: Category[] = ["Academic", "Sports", "Cultural", "Career", "Welfare", "Other"];

type Draft = {
  title: string;
  category: Category;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  description: string;
  hasRegistration: boolean;
  registration: string;
  fee: string;
};

const EMPTY: Draft = {
  title: "",
  category: "Other",
  date: "",
  startTime: "",
  endTime: "",
  venue: "",
  description: "",
  hasRegistration: false,
  registration: "",
  fee: "Free",
};

const SAMPLE_READ: Draft = {
  title: "Careers in Biomedical Research",
  category: "Career",
  date: "2026-12-17",
  startTime: "14:00",
  endTime: "16:00",
  venue: "Lecture Theatre 1",
  description:
    "Alumni working in research labs and pharma share their paths after NUMed. Q&A and refreshments provided.",
  hasRegistration: true,
  registration: "https://forms.gle/example",
  fee: "Free",
};

const READING_STEPS = [
  { label: "Title", key: "title" },
  { label: "Date and time", key: "date" },
  { label: "Venue", key: "venue" },
  { label: "Registration link", key: "reg" },
  { label: "Category and description", key: "desc" },
];

export default function AddEvent() {
  const router = useRouter();
  const [session, setSessionState] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"start" | "reading" | "form" | "done">("start");
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [fromPoster, setFromPoster] = useState(false);
  const [stepDone, setStepDone] = useState(0);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [edited, setEdited] = useState(false);
  const [dirty, setDirty] = useState(false);

  // Any draft change marks the form dirty so we can warn before leaving unsaved.
  function setDraftDirty(updates: Partial<Draft>) {
    setDraft((d) => ({ ...d, ...updates }));
    setDirty(true);
  }
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    const s = getSession();
    (async () => {
      if (!s) {
        router.replace("/societies");
        return;
      }
      setSessionState(s);
      // Editing an existing event? Load it from the database.
      const editParam = new URLSearchParams(window.location.search).get("edit");
      if (editParam) {
        const ev = await loadEventForEditAction(editParam);
        if (ev) {
          setEditId(ev.id);
          setDraft({
            title: ev.title,
            category: ev.category,
            date: ev.date,
            startTime: ev.startTime,
            endTime: ev.endTime ?? "",
            venue: ev.venue,
            description: ev.description,
            hasRegistration: !!ev.registration,
            registration: ev.registration ?? "",
            fee: ev.fee ?? "Free",
          });
          setPhase("form");
        }
      }
      setReady(true);
    })();
  }, [router]);

  function startReading() {
    if (!fileName) {
      setError("Choose a poster photo first.");
      return;
    }
    setError("");
    setFromPoster(true);
    setPhase("reading");
    // Fake the AI reading: reveal checklist steps, then show the form (stage 7 = real ILMU call).
    READING_STEPS.forEach((_, i) => {
      setTimeout(() => setStepDone(i + 1), 600 * (i + 1));
    });
    setTimeout(() => {
      setDraft(SAMPLE_READ);
      setPhase("form");
    }, 600 * READING_STEPS.length + 400);
  }

  function openBlankForm() {
    setFromPoster(false);
    setPhase("form");
  }

  async function submit() {
    if (!session) return;
    if (!draft.title || !draft.date || !draft.startTime || !draft.venue || !draft.description) {
      setError("Please fill in the title, date, start time, venue and description.");
      return;
    }
    // Sanity-check the date: browser date inputs allow typing absurd years like 12026.
    const parsed = new Date(`${draft.date}T12:00:00+08:00`);
    const year = Number(draft.date.slice(0, 4));
    if (Number.isNaN(parsed.getTime()) || year < 2026 || year > 2030) {
      setError("That date doesn't look right. Please check the year (2026–2030).");
      return;
    }
    if (draft.endTime && draft.endTime <= draft.startTime) {
      setError("The end time must be after the start time.");
      return;
    }
    if (draft.hasRegistration && !draft.registration.trim()) {
      setError("Add the form link, or choose 'No, just turn up'.");
      return;
    }
    // Resubmitting a rejected event clears the reason and returns to Pending (Decision Q14).
    const existing = editId ? await loadEventForEditAction(editId) : null;
    const event: Event = {
      id: editId ?? `${Date.now()}`,
      title: draft.title,
      society: session.society,
      category: draft.category,
      date: draft.date,
      startTime: draft.startTime,
      endTime: draft.endTime || undefined,
      venue: draft.venue,
      description: draft.description,
      poster: fileName,
      registration: draft.hasRegistration ? draft.registration.trim() : undefined,
      fee: draft.fee || undefined,
      status: "Pending",
      rejectionReason: undefined,
      // Date change on an approved event: remember the old date to show "Moved from".
      rescheduledFrom:
        existing && existing.status === "Approved" && existing.date !== draft.date
          ? existing.date
          : undefined,
      submittedBy: session.email,
      submittedAt: new Date().toISOString(),
    };
    await submitEventAction(event);
    setEdited(!!editId);
    setDirty(false);
    setPhase("done");
  }

  if (!ready || !session) return null;

  const field =
    "mt-1.5 w-full rounded-[12px] border border-line px-4 py-3 text-[15px] outline-none focus:border-navy";
  const label = "mt-4 block font-bold";

  return (
    <div className="mx-auto min-h-screen w-full max-w-[720px] bg-white">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white px-4 py-3">
        <button
          onClick={() => {
            if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
            router.push(editId ? "/my-events" : "/");
          }}
          aria-label="Back"
          className="text-ink"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <div>
          <p className="font-bold">{phase === "form" ? "Submit an event" : "Add an event"}</p>
          <p className="text-sm text-secondary">{session.society}</p>
        </div>
      </div>

      {phase === "start" && (
        <div className="px-5 py-6">
          <h1 className="text-3xl font-extrabold">Start with what you already have</h1>
          <p className="mt-2 text-lg text-secondary">
            We'll read the details for you. You just check them.
          </p>

          {/* Tabs */}
          <div className="mt-5 flex rounded-[14px] bg-page p-1">
            <button
              className="flex-1 rounded-[10px] bg-white py-3 font-bold text-ink shadow-sm"
            >
              Upload poster
            </button>
          </div>

          <div className="mt-5 rounded-[14px] border-2 border-dashed border-line px-4 py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[14px] bg-page text-navy">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="9" cy="10" r="1.8" />
                  <path d="M4 19l5-6 4 5 3-3 4 4" />
                </svg>
              </div>
              <h2 className="mt-3 text-lg font-bold">Upload your event poster</h2>
              <p className="mt-1 text-[15px] text-secondary">
                Any shape works: A4, square or story. JPG or PNG, up to 5 MB.
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    if (f.size > 5 * 1024 * 1024) {
                      setError("That file is over 5 MB. Please pick a smaller one.");
                      return;
                    }
                    setError("");
                    setFileName(f.name);
                  }
                }}
              />
              <div className="mt-5 flex justify-center gap-3">
                <button
                  onClick={() => fileRef.current?.click()}
                  className="rounded-[12px] bg-navy px-5 py-3 font-bold text-white"
                >
                  Choose from photos
                </button>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="rounded-[12px] border border-line px-5 py-3 font-bold text-ink"
                >
                  Take photo
                </button>
              </div>
              {fileName && <p className="mt-4 font-semibold text-ink">{fileName}</p>}
          </div>

          {error && (
            <p className="mt-4 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
              {error}
            </p>
          )}

          <p className="mt-5 text-[15px] text-tertiary">
            Tip: a screenshot of your Instagram post works too.
          </p>

          <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white">
            <div className="mx-auto w-full max-w-[720px] px-4 py-3.5">
              <button
                onClick={startReading}
                className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
              >
                <span>✦</span> Read the details
              </button>
              <button
                onClick={openBlankForm}
                className="mt-2 w-full text-center font-semibold text-navy underline"
              >
                Fill in the form myself instead
              </button>
            </div>
          </div>
          <div className="h-32" />
        </div>
      )}

      {phase === "reading" && (
        <div className="px-5 py-8">
          <div className="mx-auto w-56">
            <div
              className="flex aspect-[3/4] flex-col justify-between rounded-[10px] p-3 text-white"
              style={{ backgroundColor: POSTER_COLOURS["Career"] }}
            >
              <p className="text-[8px] font-semibold tracking-widest uppercase opacity-90">
                {session.society}
              </p>
              <p className="text-sm font-extrabold uppercase leading-tight">
                Careers in Biomedical Research
              </p>
              <p className="text-[8px] font-semibold uppercase opacity-90">
                Thu 3 Dec · 2–4pm · LT1
              </p>
            </div>
          </div>
          <p className="mt-6 text-center text-xl font-bold">Reading your poster…</p>
          <div className="mt-5 space-y-3 rounded-[14px] bg-page p-4">
            {READING_STEPS.map((step, i) => (
              <div key={step.key} className="flex items-center justify-between text-[15px]">
                <span className="flex items-center gap-2.5">
                  {i < stepDone ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1F6B40" strokeWidth="2.5">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                  ) : (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-navy" />
                  )}
                  <span className={i < stepDone ? "text-ink" : "text-secondary"}>{step.label}</span>
                </span>
                {i < stepDone ? (
                  <span className="text-secondary">
                    {["Careers in Biomedical Research", "Thu 3 Dec, 2–4 pm", "Lecture Theatre 1", "Looking…", "Looking…"][i]}
                  </span>
                ) : (
                  <span className="text-tertiary">Looking…</span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[15px] text-secondary">
            Usually takes a few seconds. You'll check everything on the next screen.
          </p>
        </div>
      )}

      {phase === "done" && (
        <div className="px-5 py-16 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E1F3E8] text-[#1F6B40]">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
          </div>
          <h1 className="mt-6 text-3xl font-extrabold">
            {edited ? "Edit saved!" : "Event submitted!"}
          </h1>
          <p className="mt-3 text-lg text-secondary">
            {edited ? (
              <>
                Your changes are saved and the event is{" "}
                <span className="font-bold text-ink">waiting for SA approval again</span>. You'll
                see its status in My events.
              </>
            ) : (
              <>
                Your event is now <span className="font-bold text-ink">waiting for SA approval</span>.
                You'll see its status in My events, and SA's reason there if anything needs fixing.
              </>
            )}
          </p>
          <Link
            href="/my-events"
            className="mt-8 inline-block w-full rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
          >
            Go to My events
          </Link>
          <Link href="/" className="mt-3 inline-block font-semibold text-navy underline">
            Back to the board
          </Link>
        </div>
      )}

      {phase === "form" && (
        <div className="px-5 pt-5 pb-28">
          {fromPoster && (
            <div className="mb-4 flex items-start gap-2.5 rounded-[12px] bg-[#E2EBF8] px-4 py-3.5 text-[15px] text-navy">
              <span className="mt-0.5">✦</span>
              <p>
                <span className="font-bold">Filled in from your poster.</span> Please check every
                field before submitting.
              </p>
            </div>
          )}

          {error && (
            <p className="mb-4 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]">
              {error}
            </p>
          )}

          <label className={label} htmlFor="f-title">Event title</label>
          <input
            id="f-title"
            value={draft.title}
            maxLength={100}
            onChange={(e) => setDraftDirty({ ...draft, title: e.target.value })}
            className={field}
          />

          <label className={label} htmlFor="f-category">Category</label>
          <select
            id="f-category"
            value={draft.category}
            onChange={(e) => setDraftDirty({ ...draft, category: e.target.value as Category })}
            className={field}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div>
              <label className="font-bold" htmlFor="f-date">Date</label>
              <input
                id="f-date"
                type="date"
                value={draft.date}
                onChange={(e) => setDraftDirty({ ...draft, date: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label className="font-bold" htmlFor="f-start">Start</label>
              <input
                id="f-start"
                type="time"
                value={draft.startTime}
                onChange={(e) => setDraftDirty({ ...draft, startTime: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label className="font-bold" htmlFor="f-end">End</label>
              <input
                id="f-end"
                type="time"
                value={draft.endTime}
                onChange={(e) => setDraftDirty({ ...draft, endTime: e.target.value })}
                className={field}
              />
            </div>
          </div>

          <label className={label} htmlFor="f-venue">Venue</label>
          <input
            id="f-venue"
            value={draft.venue}
            onChange={(e) => setDraftDirty({ ...draft, venue: e.target.value })}
            className={field}
          />

          <label className={label} htmlFor="f-fee">Fee</label>
          <input
            id="f-fee"
            value={draft.fee}
            placeholder="Free, or e.g. RM 5"
            onChange={(e) => setDraftDirty({ ...draft, fee: e.target.value })}
            className={field}
          />

          <p className="mt-5 font-bold">Do people need to register?</p>
          <div className="mt-2 flex gap-3">
            <button
              onClick={() => setDraftDirty({ ...draft, hasRegistration: true })}
              className={`flex-1 rounded-[12px] border py-3 font-bold ${
                draft.hasRegistration ? "border-navy bg-[#E2EBF8] text-navy" : "border-line text-ink"
              }`}
            >
              Yes, via a form
            </button>
            <button
              onClick={() => setDraftDirty({ ...draft, hasRegistration: false, registration: "" })}
              className={`flex-1 rounded-[12px] border py-3 font-bold ${
                !draft.hasRegistration ? "border-navy bg-[#E2EBF8] text-navy" : "border-line text-ink"
              }`}
            >
              No, just turn up
            </button>
          </div>

          {draft.hasRegistration && (
            <>
              <label className={label} htmlFor="f-reg">Form link</label>
              <input
                id="f-reg"
                type="url"
                value={draft.registration}
                placeholder="https://forms.gle/…"
                onChange={(e) => setDraftDirty({ ...draft, registration: e.target.value })}
                className={field}
              />
              <p className="mt-2 flex items-center gap-1.5 text-sm text-[#1F6B40]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                Google Forms link detected. Microsoft Forms links work too.
              </p>
            </>
          )}

          <label className={label} htmlFor="f-desc">Description</label>
          <textarea
            id="f-desc"
            rows={5}
            maxLength={1000}
            value={draft.description}
            placeholder="What it is, who it's for and what to bring."
            onChange={(e) => setDraftDirty({ ...draft, description: e.target.value })}
            className={field}
          />

          <div className="fixed inset-x-0 bottom-0 border-t border-line bg-white">
            <div className="mx-auto w-full max-w-[720px] px-4 py-3.5">
              <button
                onClick={submit}
                className="w-full rounded-[14px] bg-navy py-4 text-lg font-bold text-white"
              >
                Submit for approval
              </button>
              <p className="mt-2 text-center text-sm text-tertiary">
                SA reviews every event before it goes live.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
