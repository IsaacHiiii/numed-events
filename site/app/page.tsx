import Board from "@/components/board";
import { fetchEventsForBoard } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Supabase query subject to RLS: only Approved/Cancelled events come back.
  const events = await fetchEventsForBoard();
  return <Board events={events} />;
}
