// Event data shape follows PRD.md → Event data. Stage 5: the data lives in Supabase;
// this file keeps the shared types and styles the screens use.

export type Category = "Academic" | "Sports" | "Cultural" | "Career" | "Welfare" | "Other";

export type Event = {
  id: string;
  title: string;
  society: string;
  category: Category;
  date: string; // YYYY-MM-DD, Malaysia time
  startTime: string; // HH:MM
  endTime?: string;
  venue: string;
  description: string;
  poster?: string; // poster reference; real uploaded images arrive with stage 5 storage
  registration?: string; // form link, or undefined = no registration
  fee?: string;
  status: "Pending" | "Approved" | "Rejected" | "Cancelled";
  rejectionReason?: string;
  // Set when an approved event's date is changed; shown as "Moved from <date>".
  rescheduledFrom?: string;
  submittedBy: string;
  submittedAt: string;
};

export const CATEGORY_STYLES: Record<Category, { text: string; bg: string }> = {
  Academic: { text: "#24508F", bg: "#E2EBF8" },
  Sports: { text: "#1F6B40", bg: "#E1F3E8" },
  Cultural: { text: "#62379A", bg: "#EFE6FA" },
  Career: { text: "#8A4B00", bg: "#FCEFD9" },
  Welfare: { text: "#0B6670", bg: "#DDF2F3" },
  Other: { text: "#4A5468", bg: "#EDF0F4" },
};

// Placeholder poster colours (poster backdrop only; real posters arrive at stage 9)
export const POSTER_COLOURS: Record<Category, string> = {
  Academic: "#24508F",
  Sports: "#1F6B40",
  Cultural: "#62379A",
  Career: "#8A4B00",
  Welfare: "#0B6670",
  Other: "#4A5468",
};
