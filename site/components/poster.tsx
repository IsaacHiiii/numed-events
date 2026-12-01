"use client";

// Shared UI bits for the event board and event page (stage 1 screens).

export function PlaceholderPoster({
  society,
  title,
  date,
  time,
  category,
  full = false,
}: {
  society: string;
  title: string;
  date: string;
  time: string;
  category: string;
  full?: boolean;
}) {
  return (
    <div
      className={`flex flex-col justify-between bg-navy p-4 text-white ${full ? "aspect-[3/4] w-full rounded-[14px]" : "h-[92px] w-[92px] shrink-0 rounded-[10px] p-2.5"}`}
    >
      <div
        className={`font-semibold tracking-widest uppercase ${full ? "text-xs" : "text-[7px]"}`}
      >
        {society}
      </div>
      <div
        className={`font-extrabold uppercase leading-tight ${full ? "text-3xl" : "text-[10px] leading-[1.15]"}`}
      >
        {title}
      </div>
      <div
        className={`font-semibold uppercase ${full ? "text-sm" : "text-[7px]"}`}
      >
        {date} · {time}
      </div>
    </div>
  );
}
