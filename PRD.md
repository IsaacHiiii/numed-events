# NUMed Events — Product Requirements Document

1 Dec 2026 · Isaac Hii

## Overview

NUMed Events is one web page where NUMed students see every upcoming society and university event, and societies post events by uploading the poster they already made.

| Item | Detail |
| --- | --- |
| Product | NUMed Events (working name) |
| Built for | ILMUcode: Jom Bina hackathon (YTL AI Labs) |
| Owner | Isaac Hii |
| Partner | NUMed Student Association (SA), which has agreed to help and approve events |
| Build tool | ILMUcode (AI coding agent), with the Ponytail and Grill Me skills |
| Build week | 1–8 Dec 2026 |
| Submission deadline | 8 Dec 2026, 12:00 pm |
| Status | Draft PRD |

## Problem

NUMed has no single place that lists upcoming events, so students miss events and societies struggle to reach them.

- Each society posts separately on its own Instagram, WhatsApp groups and Google Forms.
- Students must follow many accounts and groups, and events get buried in chat.
- Societies cannot see what other societies have planned, so events clash.
- Newcastle University students in the UK have a central Students' Union "What's On" page. NUMed students have no equivalent.
- Existing platforms (CampusGroups, Engage, Luma) make organisers retype event details into a form, so many societies skip them and only post on Instagram.

**Evidence to collect this week:** quotes from 3–5 students and society committee members about missed events or clashes.

## Users and roles

Three roles, and only two of them log in.

| Role | Who | Logs in? | Can do |
| --- | --- | --- | --- |
| Student | Any NUMed student | No | Browse and filter events, open event pages, register, add to calendar |
| Society | Committee using the official society email | Yes, email only on the allowlist | Submit events (poster upload + AI fill), edit or cancel own events, see status (pending, approved, rejected) |
| Admin | 2–3 SA members | Yes, admin emails only | Approve, edit or reject any event; manage the society email allowlist |

## Goals and success metrics

By the 8 Dec deadline, the board is live and real societies and students are using it. Targets below are first guesses to confirm with SA.

| Goal | Metric | Target by 8 Dec |
| --- | --- | --- |
| Live product | Public link working on phone and laptop | Yes |
| Societies onboard | Societies that submitted at least one event | 5 |
| Content | Approved upcoming events on the board | 15 |
| Student use | Unique visitors | 100 |
| Engagement | Clicks on Register or Add to calendar | 30 |
| Easy submitting | Median time to submit an event with poster upload | Under 1 minute |
| Feedback | Quotes from SA, societies and students | 5 |

## Features

P0 must ship by 8 Dec; P1 only if P0 is done and working; P2 is after the hackathon.

| Priority | Feature | Role | Notes |
| --- | --- | --- | --- |
| P0 | Event board | Student | Upcoming approved events sorted by date, as poster rows (square poster on the left); past events hidden |
| P0 | Filters | Student | Category, "This week", and a "By SA" chip that shows only Student Association events |
| P0 | Event page | Student | Full details, Add to Google Calendar; Register button opens the society's Google Forms or Microsoft Forms link, and is hidden for events with no registration |
| P0 | Society login | Society | 6-digit code sent by email (not a link, so university email scanners can't use it up); only allowlisted society emails can log in |
| P0 | My events | Society | Society home after login: + Add event, own events with Pending / Live / Rejected status and SA's reason; edit or cancel |
| P0 | Submit event form | Society | All fields in Event data; saved as Pending |
| P0 | Poster-to-event AI | Society | Upload poster; ILMU fills the form; society checks and edits before submitting |
| P0 | Approval dashboard | Admin | List of pending events; approve, edit or reject with a reason |
| P0 | Mobile-friendly design | All | Most students will open it on their phone |
| P1 | Calendar view | Student | List / Calendar tabs on the board; month grid with category-coloured dots; tap a day to list its events; same filters as the list; use a ready-made calendar library |
| P1 | Allowlist manager | Admin | Add or remove society emails without touching code (until then, edit the list in Supabase) |
| P1 | Academic dates | Student | Exam weeks and holidays shaded on the calendar and shown on the board, so societies avoid clashes |
| P1 | Share button | Student | Share an event link to WhatsApp |
| P2 | Add to Home Screen | Student | Progressive Web App: own icon, opens full screen like an app |
| P2 | Calendar subscribe link | Student | iCal feed: subscribe once and every approved event appears in the student's own calendar app |
| P2 | Follow societies + reminders | Student | Needs student login |
| P2 | QR check-in and attendance | Society | Replaces separate attendance forms |

## User flows

A society's poster becomes a live event in under a minute of their time, with SA as the only gate.

1. Society uploads its poster.
2. AI reads it and fills the form.
3. Society checks every field and submits. The event is saved as Pending.
4. SA reviews it:
    - Approve: the event goes live on the board.
    - Reject with a reason: the society sees the reason in My events, fixes the event and resubmits (back to step 3).
5. Students browse the live board and tap Register or Add to calendar.

Students need no account: they open the link, filter, then tap Register or Add to calendar.

## Design

The final look is option F: a clean navy-and-white style with Luma-style poster rows. Every screen is mocked up on the NUMed Events design canvas in Claude (https://claude.ai/artifact/WA8gXe1Mr9Pi2gtqfLhcca, rows 2 and 3). The same screens are saved as images in the project's design folder (`design/1-final-screens`), which ILMUcode reads together with this PRD.

**Style**

| Element | Value |
| --- | --- |
| Font | Inter (Google Fonts), weights 400–800 |
| Primary (header, buttons, active tabs) | Navy #1E3A6E |
| Text | #16213A; secondary text #4A5468 and #5A6478 |
| Backgrounds | White #FFFFFF; page grey #F6F7F9 |
| Borders and dividers | #E2E6EE, #EDF0F4 |
| Error and reject | Red #B42318 on #FDECEC |
| Corners | 12–14 px on cards and buttons; 10 px on posters |
| Touch targets | Buttons 44–50 px tall |
| Layout | Designed at 390 px wide (phone); on laptops, centre the content at about 720 px wide |

**Category colours** (tag text on tag background)

| Category | Text | Background |
| --- | --- | --- |
| Academic | #24508F | #E2EBF8 |
| Sports | #1F6B40 | #E1F3E8 |
| Cultural | #62379A | #EFE6FA |
| Career | #8A4B00 | #FCEFD9 |
| Welfare | #0B6670 | #DDF2F3 |

**Screens**

| Mock-up | Screen | Key layout |
| --- | --- | --- |
| F | Event board | Navy header with "For societies" link; List / Calendar tabs; filter chips; day headings like "Thursday / 3 Dec"; each event = square poster (92 px) on the left, society + category tag, bold title, clock + time, pin + venue, thin divider |
| F1, F5 | Event page | Full poster at its real shape (tap to enlarge); title, "By [society]"; grey box with date, time, venue, fee; bottom bar: Register ("Opens Google Form") + Add to calendar, or Add to calendar only with "No registration needed: just turn up" |
| F2 | Calendar | Month grid with category-coloured dots; selected day filled navy, today ringed; that day's events listed below in the poster-row style |
| G1 | Society login | Email step, then 6 code boxes; "Check your Junk folder" + "Send a new code" |
| G2, G3 | My events | Big "+ Add event" button; events with Pending / Live / Rejected badges and SA's reason; floating "+ Add event" on the board while logged in |
| F3a, F3b, F3 | Add event | Upload poster → "Reading your poster…" checklist → filled form with "Filled in from your poster" banner and registration choice |
| F4 | SA approval | Pending / Approved / Rejected tabs; poster, details, Approve / Edit / Reject; reject opens a reason box |

**Posters:** crop to a square in lists and the calendar (cover, centred); show the full poster on the event page. Accept any shape; shrink large files on upload.

**No Newcastle or NUMed logo or crest** anywhere in the app.

## Event data

Each event stores these fields. "AI fills" means ILMU suggests the value from the poster or caption and the society confirms it. All dates and times are Malaysia time (UTC+8).

| Field | Type | Required | AI fills | Example |
| --- | --- | --- | --- | --- |
| Title | Text, max 100 characters | Yes | Yes | Biomed Career Talk 2027 |
| Society | From the logged-in account | Yes | No | Biomedical Science Society |
| Category | Academic, Sports, Cultural, Career, Welfare, Other | Yes | Suggests | Career |
| Date | Date | Yes | Yes | 2026-12-12 |
| Start time | Time | Yes | Yes | 14:00 |
| End time | Time | No | Yes | 16:00 |
| Venue | Text | Yes | Yes | Lecture Theatre 1 |
| Description | Text, max 1,000 characters | Yes | Yes | Short summary of the event |
| Poster | Image, JPG or PNG, max 5 MB | No | No | Uploaded file |
| Registration | None, or a form link | No | Yes, if printed | Either "No registration needed" or a Google Forms / Microsoft Forms link |
| Fee | Free or amount in RM | No | Yes | Free |
| Status | Pending, Approved, Rejected, Cancelled | System | No | Pending |
| Rejection reason | Text | If rejected | No | Date clashes with exams |
| Submitted by / at | Email and timestamp | System | No | Set automatically |

## Decisions (session 0, 1 Dec 2026)

Settled with Isaac before building. Future sessions must follow these.

1. **Q1 Start now**: build stage 1 (student board, fake data) in this session, no accounts needed.
2. **Q2 Environment**: ILMUcode checks the Mac for Node.js itself and installs anything missing.
3. **Q3 Fake data**: code-generated placeholder posters and ~10 realistic fake events; real posters only at stage 9.
4. **Q4 Name**: "NUMed Events" for now; one string, easy to rename.
5. **Q5 Checklist**: the SA confirmations, 10 poster screenshots and student quotes are tracked as an unchecked checklist here; remind Isaac at stages where each blocks progress.
6. **Q6 ILMU cost**: ILMUcode researches the JomBina free-access question in a later session before stage 7; manual form fallback keeps stages 1–6 unblocked.
7. **Q7 Fake roles (stages 1–3)**: temporary "View as: Student / Society / Admin" toggle in the app, deleted when real login lands at stage 6.
8. **Q8 Timezone**: the whole app pins to Asia/Kuala_Lumpur; nothing depends on the viewer's device timezone.
9. **Q9 "This week" filter**: the calendar week (Monday–Sunday) containing today.
10. **Q10 Past events**: an event leaves the board once its end time (or start time, if no end time) has passed.
11. **Q11 Fake data shape**: one local file with the exact field names and types from the Event data table, so stage 5 swaps in Supabase without touching screens.
12. **Q12 Admin edit**: admins reuse the same event edit form as societies; they just get extra Approve/Reject actions.
13. **Q13–Q15 Cancelled events**: cancelling keeps the event on the public board with a grey "Cancelled" label (instead of time; grey dot on the calendar later). It is removed from the page only when the society requests deletion or SA deletes/edits it off. "Rescheduled" is not a status: the society just edits the date/time.
14. **Q14 Resubmit**: editing a rejected event and resubmitting resets it to Pending and clears the rejection reason.
15. **Q16 Privacy note** (footer): "This site stores event details and society contact emails only. No student data is collected. Questions? Contact the Student Association."
16. **Q17 "For societies" link**: goes straight to the society login screen; no separate page.
17. **Q18 Login code resends**: max 3 per 15 minutes per email, with a friendly "try again in X minutes" message.
18. **Q19 Submission limit**: max 5 submissions per society per day, enforced as real code at stage 5.
19. **Board filter addition (1 Dec 2026)**: Isaac asked for a "By SA" filter chip on the board so students can see Student Association events on their own. Added to the P0 Filters feature; applies the same way on the calendar view if stage 8 is built.
20. **Poster required, no caption option (1 Dec 2026)**: Isaac decided every event must have a poster, so the "Paste caption" option is removed from the add-event flow. The PRD's flow becomes: upload poster → AI reads it → check and submit. Poster stays a stored field; events without one can't be submitted.
21. **Rescheduled note (3 Dec 2026)**: when a society edits an approved event and changes its date, the event stores the old date and shows a "Moved from <date>" note (orange) on the board row and event page, so students who saw the original date aren't confused. The note expires 3 days after the resubmission, then the event shows without it. Editing still returns the event to Pending for SA re-approval. Also: pending events are deleted outright (button says "Delete event"); approved events can be cancelled (stay on the board with the Cancelled label).

### Pending checklist (Isaac's tasks)

- [ ] SA: list of official society emails for the allowlist (blocks stage 6)
- [ ] SA: which 2–3 SA members are admins (blocks stage 6)
- [ ] SA: final category list (only blocks stage 9 if changed)
- [ ] SA: academic dates to show (blocks stage 8/P1 only)
- [ ] SA: can they announce the launch? (stage 9)
- [ ] SA: product name final decision (any time before launch)
- [ ] Confirm: is ILMU poster reading covered by JomBina free access? (blocks stage 7; ILMUcode researches first)
- [ ] Collect 10 poster screenshots for the AI test (start now; blocks stage 7)
- [ ] Collect 3–5 student/society quotes as evidence (stage 9)

## Anti-spam, security and privacy

No one outside the society allowlist can post, and nothing goes public until SA approves it.

**Anti-spam**

1. Only allowlisted society emails can log in and submit.
2. Every new event starts as Pending and is visible only to admins and its society.
3. Limit each society to 5 submissions per day.
4. Poster uploads: JPG or PNG only, max 5 MB.

**Security**

1. Use a ready-made login service (Supabase Auth). No home-made passwords.
2. Keep the ILMU API key on the server only, never in browser code or in GitHub.
3. Database rules (Supabase Row Level Security): students read approved events only; a society edits only its own events; only admins approve, reject or edit any event.
4. Ask ILMUcode to review the code for security problems before launch.

**Privacy**

1. Students browse without an account, so no student data is stored in version one.
2. Store only society emails and event details.
3. Add a one-line privacy note on the site: what is stored and who to contact (SA).

## Tech stack

All free tiers, chosen because ILMUcode can set them up step by step for a beginner.

| Part | Tool | Job |
| --- | --- | --- |
| Building | ILMUcode | AI agent that writes, runs and fixes the code |
| Agent skills | Ponytail, Grill Me (with Grilling) | Ponytail keeps the code as small and simple as possible; Grill Me makes ILMUcode question the plan before building |
| Website | Next.js | Pages for students, societies and admins |
| Database, login, file storage | Supabase | Stores events and posters; email one-time-code login; Row Level Security |
| Email sending | Resend or Brevo (free tier) | Delivers the login codes through Supabase custom SMTP |
| Poster reading | ILMU API: vision model (ilmu-vision-v1.3) to read the image, language model (ilmu-mini-v3.3) to pull out the fields | Turns a poster or caption into event fields; ILMUcode confirms the exact models in the ILMU docs |
| Hosting | Vercel | Puts the site online with a public link |
| Code storage | GitHub | Saves versions so mistakes can be undone |

Open question: check whether ILMU API calls for poster reading are covered by JomBina's free access, or need a small PAYG top-up.

Login emails need a free email-sending service (Resend or Brevo) connected to Supabase as custom SMTP. Supabase's built-in email only reaches the project's own team, at 2 emails per hour. Tell societies to check their Junk folder for the first code.

## Out of scope for week one

- Student accounts, following societies and personal reminders
- Built-in registration and ticketing (link to the society's existing form instead)
- Payments
- QR check-in and attendance
- Native iOS or Android app (the mobile website is enough)
- Events from other universities

## Build stages

Build in 9 stages, one ILMUcode session each, and only start the next stage when the "Done when" check passes. Stages 1–3 build every screen with fake data using only ILMUcode; accounts are set up later, each at the stage that first needs it. The AI comes after the manual form works, so there is always a fallback.

| Stage | Build | Screens | Accounts to set up | Done when |
| --- | --- | --- | --- | --- |
| 1. Board with fake data | Next.js site: event list with poster rows, filters, event page with both registration states | F, F1, F5 | None (ILMUcode only) | Runs on your laptop and matches the mock-ups |
| 2. Society screens with fake data | For societies link, login screens, My events, add-event flow (upload or paste, reading screen, check form) | G1, G2, G3, F3a, F3b, F3 | None | You can click through the whole society journey on your laptop |
| 3. SA approval screen with fake data | Pending / Approved / Rejected tabs, approve, edit, reject with reason | F4 | None | Approve and reject buttons change the event's status on screen |
| 4. Put it online | Push code to GitHub, deploy on Vercel | — | GitHub, Vercel | ✅ Done 3 Dec 2026: repo github.com/IsaacHiiii/numed-events (private), live at https://site-three-xi-25.vercel.app, deploys via `vercel --prod` from site/ until the Git auto-deploy is connected in the Vercel dashboard |
| 5. Real database | Supabase events table + poster storage; submit saves as Pending; board shows approved events only; Row Level Security | F, F3, F4 | Supabase | ✅ Done 3 Dec 2026: project iqtvmkbsubabvtatfpaj, table public.events, RLS (anon reads Approved/Cancelled only; writes go through server actions with the service key), 9 seeded events. Poster file storage still pending (stage 7/9 uses placeholders) |
| 6. Society and SA login | Email 6-digit code, society allowlist, SA admin accounts | G1, G2, F4 | Resend or Brevo; society email list and admin emails from SA | ✅ Done 6 Dec 2026: real codes emailed via Resend (onboarding@resend.dev — free tier sends only to the account owner's Gmail until a domain is verified), allowlists + login_codes tables in Supabase, rate limit 3 resends/15 min, 10-min code expiry. Demo accounts demo@example.edu.my / sa-demo@example.edu.my use fixed code 482913 and skip email. Real society emails from SA still to be added to the allowlist |
| 7. Poster-reading AI | Upload poster; ILMU vision fills the form | F3a, F3b, F3 | ILMU API key | At least 8 of your 10 test screenshots fill title, date, time and venue correctly (see AI test log) |
| 8. Calendar view (optional) | List / Calendar toggle, month grid with dots, tap a day | F2 | None | Every approved event shows on the right day |
| 9. Go live and prove it | Add 10–15 real events, SA shares the link, collect visits, quotes and screenshots | — | None | Real students and societies used it; evidence saved |

If time runs short, skip stage 8: stages 1–7 plus stage 9 are the full P0 product.

### AI test with your own screenshots

Test stage 7 with real NUMed posters before showing it to societies, and fix the prompt until the results are good.

1. Collect 10 screenshots: posters from different societies, Instagram post screenshots, and at least one in Bahasa Malaysia, one portrait A4 and one square.
2. Include 2 hard cases: a poster with the registration link only as a QR code, and a busy poster with small text.
3. Run each through the add-event flow and record the result below: tick, cross, or "missing".
4. When a field is often wrong, ask ILMUcode to improve the AI prompt for that field, then rerun the failures.

| # | Screenshot | Title | Date | Time | Venue | Registration link | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |  |
| 4 |  |  |  |  |  |  |  |
| 5 |  |  |  |  |  |  |  |
| 6 |  |  |  |  |  |  |  |
| 7 |  |  |  |  |  |  |  |
| 8 |  |  |  |  |  |  |  |
| 9 |  |  |  |  |  |  |  |
| 10 |  |  |  |  |  |  |  |

## Risks and open questions

The biggest risk is an empty board at launch; the fix is to load real events before sharing the link.

| Risk | Fallback |
| --- | --- |
| Empty board, so no one visits | Isaac and SA add 10–15 real events from society Instagram pages before launch |
| Societies don't submit | Ask 3–5 society presidents to commit before launch; SA announces it |
| AI misreads poster dates or times | Society always reviews and edits the filled form before submitting |
| ILMU API cost or limits | Manual form still works without AI |
| Running out of time | Ship P0 only; drop all P1 |
| Login setup breaks | Fallback: societies submit without login, SA approves everything |

**To confirm with SA**

- [ ] List of official society emails for the allowlist
- [ ] Which 2–3 SA members are admins
- [ ] Final category list
- [ ] Academic dates to show (exam weeks, holidays)
- [ ] Can SA announce the launch to all students?
- [ ] Product name: NUMed Events or something else?
- [ ] Is ILMU poster reading covered by JomBina free access?
