# NUMed Events 🗓️

A mobile-first events board for Newcastle University Medicine Malaysia (NUMed) students: every campus event in one place, with an approval workflow run by the Student Association.

**Live demo:** https://site-three-xi-25.vercel.app — log in as a society with the demo account `demo@example.edu.my` (code `482913`), or as an SA admin at `/admin/login` with `sa-demo@example.edu.my` (same code).

<p>
<img src="docs/screenshots/board.png" width="240" alt="Event board" />
<img src="docs/screenshots/event-page.png" width="240" alt="Event page" />
<img src="docs/screenshots/login.png" width="240" alt="Society login" />
</p>

## Why

NUMed has no central events page — each society posts separately on Instagram and WhatsApp groups, so students miss events and society schedules clash. Existing platforms make organisers retype details into forms, so societies skip them. NUMed Events is one board everyone checks, with a submission flow designed to take under a minute.

## What it does

- **Event board** (students, no login): upcoming events grouped by day, filter chips (category, "This week", "By SA"), past events hidden automatically
- **Event pages**: full details, one-tap Google Calendar add, registration via the society's own Google/Microsoft Form
- **Society login**: 6-digit email code (real codes sent via Resend), only allowlisted society emails can log in
- **My events**: societies submit, edit, resubmit rejected events (with SA's reason shown) and cancel live events
- **SA approval dashboard**: pending / approved / rejected tabs, approve or reject with a reason — nothing goes public until SA approves
- **Security**: Supabase Row Level Security enforces "approved events only" at the database; writes go through server-side actions; all keys live in env vars, never in the repo

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase (Postgres + RLS) · Resend (login emails) · Vercel

Built with the ILMUcode AI coding agent for the **ILMUcode: Jom Bina hackathon** (YTL AI Labs), Dec 2026.

## Status

Feature-complete through stage 6 of the build plan (board, login, database, approvals, email codes — all live and working). Remaining for a full launch: the AI poster-reading step (ILMU vision API fills the event form from an uploaded poster — the manual form works as the fallback), real poster image storage, and the calendar view. **I plan to complete these and take it to real NUMed societies in the future.** The full plan, decision log and design mock-ups are in [`PRD.md`](PRD.md).

## Run it locally

```bash
cd site
npm install
cp .env.example .env.local   # fill in Supabase + Resend keys
npm run dev
```

Then open http://localhost:3000. The database schema is in the Supabase project (`events`, `societies`, `admins`, `login_codes` tables).
