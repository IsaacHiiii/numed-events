# Prompts for ILMUcode

Copy one prompt per session, in order. Start a **new session** for each stage, and only move on when that stage's "Done when" check in `PRD.md` passes.

---

## Session 0 — Grill the plan (no code yet)

Type `/grill-me` first. If ILMUcode doesn't recognise it, start the message with "Use the grilling skill to grill me." instead.

```
/grill-me

Grill me on PRD.md, AGENTS.md and the screens in design/1-final-screens before we write any code. I'm a beginner, so explain any technical words.

Look for gaps, contradictions and anything a builder would have to guess, especially for build stages 1 to 3. Read the files yourself instead of asking me what they say. Ask me your questions in rounds, with your recommended answer for each.

When we reach a shared understanding, add a "Decisions" section to the end of PRD.md listing what we agreed, then stop. Don't write any code in this session.
```

---

## Stage 1 — Board with fake data

```
Use the ponytail skill. Read AGENTS.md, PRD.md and the design folder first.

Build stage 1 only: a Next.js site with the event board (design/1-final-screens/F-board.png) and the event page in both states (F1 with registration, F5 without).

- Use 8 fake events in one local data file, shaped exactly like PRD.md → Event data. Mix categories, some with a Google Forms link, some with a Microsoft Forms link and some with no registration. Use coloured placeholder posters.
- Filters: category chips and "This week". Past events hidden. Group events by day ("Thursday / 3 Dec").
- Add to calendar opens a Google Calendar link with the event details.
- Match the Design section of PRD.md exactly. Mobile first, centred at about 720 px on laptops.

Explain each step for a beginner, tell me the exact commands to run, and how to open it in my browser. When done, tell me how to check stage 1's "Done when" test, then stop.
```

---

## Stage 2 — Society screens with fake data

```
Use the ponytail skill. Read AGENTS.md, PRD.md and the design folder first.

Build stage 2 only, still with fake data and no real login:
- "For societies" link on the board → society login (G1: email step, then 6-digit code step). Any code works for now.
- My events (G2) with Pending / Live / Rejected examples and SA's reason, and the board while logged in with the floating "+ Add event" button (G3).
- Add event flow: F3a (Upload poster / Paste caption tabs) → F3b ("Reading your poster…", simulated for 2 seconds with fake results) → F3 (filled form with the registration choice: Google/Microsoft Forms link, or "No, just turn up").
- Submitting adds the event to My events as Pending (kept in memory or local storage for now).

Tell me how to click through the whole society journey to check the "Done when" test, then stop.
```

---

## Stage 3 — SA approval screen with fake data

```
Use the ponytail skill. Read AGENTS.md, PRD.md and design/1-final-screens/F4-sa-approval.png first.

Build stage 3 only: the SA approval dashboard (F4) with Pending / Approved / Rejected tabs. Approve, Edit, and Reject with a reason box. Approving an event makes it appear on the board; rejecting shows the reason in the society's My events. Still fake data, no login.

Tell me how to check the "Done when" test, then stop.
```

---

## Stage 4 — Put it online

```
Use the ponytail skill. Read AGENTS.md first.

Stage 4 only: help me put the site online. I'm a beginner. Walk me step by step through creating a GitHub account and repository, pushing this project, then creating a Vercel account and deploying it. Make sure .env files are in .gitignore before the first push.

Stop when I can open the public link on my phone.
```

---

## Stage 5 — Real database

```
Use the ponytail skill. Read AGENTS.md and PRD.md (Event data; Anti-spam, security and privacy) first.

Stage 5 only: replace the fake data with Supabase. Walk me through creating the Supabase project and putting its keys in .env.local and in Vercel.
- One events table matching PRD.md → Event data, and a storage bucket for posters (JPG/PNG, max 5 MB).
- Submitting saves an event as Pending. The board shows approved, upcoming events only.
- Turn on Row Level Security with the rules in PRD.md (societies and SA roles can use a simple placeholder until login arrives in stage 6, and tell me exactly what is temporary).

Tell me how to check the "Done when" test, then stop.
```

---

## Stage 6 — Society and SA login

```
Use the ponytail skill. Read AGENTS.md and PRD.md (Features → Society login; Tech stack) first.

Stage 6 only: real login with Supabase Auth using a 6-digit email OTP code (not a magic link), matching G1.
- Walk me through setting up Resend or Brevo as Supabase custom SMTP, and editing the email template to send the code.
- Only emails on a society allowlist table can log in as a society; unlisted emails see "This isn't a registered society email. Contact the Student Association to be added."
- SA admins are a separate list; only they can open the approval dashboard and approve or reject.
- Update the Row Level Security rules from stage 5 to use these real roles.

Tell me how to test all three cases (society email, unlisted email, SA admin), then stop.
```

---

## Stage 7 — Poster-reading AI

```
Use the ponytail skill. Read AGENTS.md and PRD.md (Poster-to-event AI; Tech stack; AI test section) first.

Stage 7 only: make F3a → F3b → F3 real using the ILMU API (OpenAI-compatible, base URL https://api.ilmu.ai/v1).
- Check the ILMU docs for the right models: a vision model to read the poster image, and a language model to turn text or a pasted caption into JSON with: title, date, start time, end time, venue, registration link, fee, category (one of the PRD categories) and a short description.
- Decide whether this needs one call or two, and explain why.
- Call ILMU from server code only, with the key in an environment variable (.env.local and Vercel). Walk me through creating the key.
- Fill the form with the results; every field stays editable. Missing fields stay empty, never guessed.
- If reading fails, show "Couldn't read this poster, please fill in the form" and keep the manual form working.

Then help me run the AI test in PRD.md with my own screenshots and fill in the test log. Stop when at least 8 of 10 pass.
```

---

## Stage 8 — Calendar view (optional)

```
Use the ponytail skill. Read AGENTS.md, PRD.md and design/1-final-screens/F2-calendar.png first.

Stage 8 only: add the List / Calendar toggle and the calendar view (F2): month grid, category-coloured dots, today ringed, tap a day to list its events below in the poster-row style. Same filters as the list. Use a ready-made library only if it's simpler than plain code.

Tell me how to check the "Done when" test, then stop.
```

---

## Stage 9 — Go live and prove it

```
Use the ponytail skill. Read AGENTS.md and PRD.md first.

Stage 9: help me launch.
1. Review the whole project for security problems and anything in PRD.md P0 that's missing or broken. List the problems first, then fix them one by one with my OK.
2. Add a one-line privacy note (what is stored, contact SA).
3. Add simple visit counting I can show judges (Vercel Analytics is fine).
4. Give me a checklist for adding 10–15 real events and sharing the link with SA.
```

---

## Handy prompts any time

- **Something broke:** "Here is the exact error: [paste]. Explain what it means in plain words, then fix the root cause."
- **Check before moving on:** "Compare what we built in this stage against PRD.md and the design images. List anything missing or different."
- **Too complicated:** "/ponytail ultra — is any of this more than the stage needs? Remove what isn't required."
