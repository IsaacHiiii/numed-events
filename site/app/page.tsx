import Board from "@/components/board";

// The board filters by the current time, so render per request.
export const dynamic = "force-dynamic";

export default function Home() {
  return <Board />;
}
