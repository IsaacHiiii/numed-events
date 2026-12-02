"use client";

// Stage 2/3 fake event store: a merged copy of the static seed events plus anything
// submitted in this demo, persisted in localStorage so edits/approvals survive reloads.
// Stage 5 swaps this module for Supabase; screens must not change (Decision Q11).

import { EVENTS, type Event } from "@/lib/events";

const KEY = "numed_events";

export function getAllEvents(): Event[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const seeded = structuredClone(EVENTS);
    localStorage.setItem(KEY, JSON.stringify(seeded));
    return seeded;
  }
  return JSON.parse(raw) as Event[];
}

export function saveAllEvents(events: Event[]) {
  localStorage.setItem(KEY, JSON.stringify(events));
}

export function upsertEvent(event: Event) {
  const events = getAllEvents();
  const i = events.findIndex((e) => e.id === event.id);
  if (i >= 0) events[i] = event;
  else events.push(event);
  saveAllEvents(events);
}

// Delete a demo event; falls back to filtering it out of the static seed list.
export function deleteEvent(id: string) {
  const events = getAllEvents();
  const kept = events.filter((e) => e.id !== id);
  saveAllEvents(kept);
}
