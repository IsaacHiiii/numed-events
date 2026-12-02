import { createClient } from "@supabase/supabase-js";
import type { Event } from "@/lib/events";

// Server-only client using the service key: bypasses RLS for submit/approve/reject.
// shortcut: stage 6 replaces this with session-checked writes once real login exists;
// until then the fake session email is trusted as submitted_by (demo allowlist only).

type Row = {
  id: string;
  title: string;
  society: string;
  category: Event["category"];
  date: string;
  start_time: string;
  end_time: string | null;
  venue: string;
  description: string;
  poster: string | null;
  registration: string | null;
  fee: string | null;
  status: Event["status"];
  rejection_reason: string | null;
  rescheduled_from: string | null;
  submitted_by: string;
  submitted_at: string;
};

export function rowToEvent(r: Row): Event {
  return {
    id: r.id,
    title: r.title,
    society: r.society,
    category: r.category,
    date: r.date,
    startTime: r.start_time.slice(0, 5),
    endTime: r.end_time?.slice(0, 5),
    venue: r.venue,
    description: r.description,
    poster: r.poster ?? undefined,
    registration: r.registration ?? undefined,
    fee: r.fee ?? undefined,
    status: r.status,
    rejectionReason: r.rejection_reason ?? undefined,
    rescheduledFrom: r.rescheduled_from ?? undefined,
    submittedBy: r.submitted_by,
    submittedAt: r.submitted_at,
  };
}

export function eventToRow(e: Event) {
  return {
    id: e.id,
    title: e.title,
    society: e.society,
    category: e.category,
    date: e.date,
    start_time: e.startTime,
    end_time: e.endTime ?? null,
    venue: e.venue,
    description: e.description,
    poster: e.poster ?? null,
    registration: e.registration ?? null,
    fee: e.fee ?? null,
    status: e.status,
    rejection_reason: e.rejectionReason ?? null,
    rescheduled_from: e.rescheduledFrom ?? null,
    submitted_by: e.submittedBy,
    submitted_at: e.submittedAt,
  };
}

function serverClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(url, key, { auth: { persistSession: false } });
}

// ---- Queries ----

export async function fetchEventsForBoard(): Promise<Event[]> {
  const { data, error } = await publicFetchAll();
  if (error) throw error;
  return data;
}

async function publicFetchAll() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/events?select=*`,
    {
      headers: {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!}`,
      },
      // Revalidate every minute: approvals appear on the board quickly.
      next: { revalidate: 60 },
    }
  );
  const data = (await res.json()) as Row[];
  return { data: data.map(rowToEvent), error: null as null };
}

export async function fetchEvent(id: string): Promise<Event | null> {
  const events = await fetchEventsForBoard();
  return events.find((e) => e.id === id) ?? null;
}

// ---- Writes (server actions call these; service key bypasses RLS) ----

export async function saveEvent(event: Event) {
  const { error } = await serverClient().from("events").upsert(eventToRow(event));
  if (error) throw error;
}

export async function deleteEventRow(id: string) {
  const { error } = await serverClient().from("events").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchAllEventsAdmin(): Promise<Event[]> {
  const { data, error } = await serverClient()
    .from("events")
    .select("*")
    .order("submitted_at", { ascending: false });
  if (error) throw error;
  return (data as Row[]).map(rowToEvent);
}

export async function fetchEventsBySociety(society: string): Promise<Event[]> {
  const all = await fetchAllEventsAdmin();
  return all.filter((e) => e.society === society);
}
