# Start here — NUMed Events kit for ILMUcode

Everything ILMUcode needs to build NUMed Events is in this folder.

## What's inside

| File or folder | What it is |
| --- | --- |
| `START-HERE.md` | This guide (for you) |
| `PRD.md` | The full plan: features, design, data, security, build stages, AI test log |
| `AGENTS.md` | Standing rules ILMUcode reads automatically: read the PRD first, one stage at a time, beginner explanations, never leak API keys |
| `PROMPTS.md` | Copy-paste prompts: session 0 (grill the plan), then stages 1–9 |
| `design/` | Images of every final screen, the rejected options, and a README |
| `.agents/skills/` | Three skills: `ponytail`, `grill-me` and `grilling` (grill-me calls grilling) |

`.agents` is a hidden folder. To see it: on a Mac, press Cmd + Shift + . in Finder; on Windows, File Explorer → View → Show → Hidden items.

## Steps

1. **Unzip** this folder somewhere easy, e.g. `Documents/numed-events`. This folder becomes your project.
2. **Open ILMUcode** and sign in with your ILMU Console account.
3. **Open the folder** as your project in ILMUcode.
4. **Check the skills loaded.** Ask: "Which skills can you use in this project?" It should list ponytail, grill-me and grilling.
   - If they're missing, copy the three folders from `.agents/skills/` into `.agents/skills/` inside your home folder (`~/.agents/skills/` on Mac, `C:\Users\<you>\.agents\skills\` on Windows), then restart ILMUcode.
   - Still missing? Paste the contents of `.agents/skills/ponytail/SKILL.md` at the start of each build session, and `.agents/skills/grilling/SKILL.md` for session 0.
5. **Session 0: grill the plan.** Copy the Session 0 prompt from `PROMPTS.md`. Answer ILMUcode's questions (you can reply "yes" to accept its recommendation). It adds a "Decisions" section to `PRD.md`.
6. **Stages 1–9.** One new session per stage, copying the prompt from `PROMPTS.md`. Only move on when the stage's "Done when" check passes.

## Accounts, only when you reach that stage

| Stage | Set up |
| --- | --- |
| 4 | GitHub, Vercel |
| 5 | Supabase |
| 6 | Resend or Brevo; society email list and admin emails from SA |
| 7 | ILMU API key (ILMU Console) |

## Before stage 7

Start collecting 10 screenshots of real NUMed event posters now (see "AI test with your own screenshots" in `PRD.md`).

## Notes

- `PRD.md` here matches the PRD doc in Claude as of 1 Dec 2026. After session 0, the copy in this folder (with the Decisions section) is the one to follow.
- The design images use sample events and coloured placeholder posters, not real NUMed data.
- Skill credits: Ponytail by Dietrich Gebert and Grill Me / Grilling by Matt Pocock, both MIT licensed (licence files are inside each skill folder).
