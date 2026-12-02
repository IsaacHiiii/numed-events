"use server";

// Server actions for society + admin writes. All go through the service key,
// which lives only in .env.local / Vercel env vars, never in the browser.
// shortcut: the demo session email is trusted as identity until real login (stage 6).

import { revalidatePath } from "next/cache";
import type { Event } from "@/lib/events";
import { deleteEventRow, fetchAllEventsAdmin, fetchEventsBySociety, saveEvent } from "@/lib/db";

export async function submitEventAction(event: Event) {
  await saveEvent(event);
  revalidatePath("/");
  revalidatePath("/my-events");
  revalidatePath("/admin");
}

export async function deleteEventAction(id: string) {
  await deleteEventRow(id);
  revalidatePath("/");
  revalidatePath("/my-events");
  revalidatePath("/admin");
}

export async function loadMyEventsAction(society: string): Promise<Event[]> {
  return fetchEventsBySociety(society);
}

export async function loadAdminEventsAction(): Promise<Event[]> {
  return fetchAllEventsAdmin();
}

export async function loadEventForEditAction(id: string): Promise<Event | null> {
  const all = await fetchAllEventsAdmin();
  return all.find((e) => e.id === id) ?? null;
}
