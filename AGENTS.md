# AGENTS.md — NUMed Events

Instructions for ILMUcode (or any coding agent) working in this project.

## What we're building

NUMed Events: a mobile-first website where NUMed students see every upcoming society event, societies add events by uploading their poster (ILMU AI fills the form), and the Student Association (SA) approves events before they go live. Built for the ILMUcode: Jom Bina hackathon; deadline 8 Dec 2026, 12:00 pm Malaysia time.

## Read first, every session

1. `PRD.md`: the plan. Follow the Features, Event data, Design and Build stages sections.
2. `design/README.md` and the images in `design/1-final-screens/`: the screens to match. Ignore `design/2-explored-directions/` (rejected options).

## Skills

- Use the **ponytail** skill (level: full) for all coding: the smallest complete change, no unrequested features, abstractions or dependencies.
- The **grill-me** / **grilling** skills are for planning. Only run them when the user asks ("/grill-me" or "grill me").

## How to work

- The user is a beginner (biomedical science student). Explain each step in plain words, tell them exactly what to type or click, and how to open the site in a browser.
- Build one stage from `PRD.md` → Build stages at a time. At the end of a stage, tell the user how to check its "Done when" test, then stop. Never start the next stage until the user says the check passed.
- If a product decision is missing or unclear, ask the user. Don't guess, and don't invent features.
- Match the Design section exactly: colours, font (Inter), layout, sizes. No Newcastle or NUMed logo or crest.
- Stages 1–3 use fake data in a local file. Keep the data shape the same as `PRD.md` → Event data, so stage 5 can swap in Supabase without rewriting screens.
- All dates and times are Malaysia time (Asia/Kuala_Lumpur, UTC+8).
- Commit to Git after each working step, with a short message.

## Stack

Next.js (App Router, create-next-app defaults), Supabase (database, poster storage, email one-time-code login, Row Level Security), Vercel (hosting), Resend or Brevo (login emails via Supabase custom SMTP), ILMU API for poster reading (OpenAI-compatible, base URL `https://api.ilmu.ai/v1`; check the ILMU docs for the right vision and language models).

## Never

- Put API keys or passwords in code, commits or chat. Use `.env.local` locally and Vercel environment variables online; keep `.env*` in `.gitignore`.
- Call the ILMU API from the browser. Only from server code.
- Let anyone except allowlisted society emails submit, or anyone except SA admins approve.
- Delete or overwrite the user's files outside this project.
