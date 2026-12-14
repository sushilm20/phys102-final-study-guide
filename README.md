# PHYS 102 Final Study Guide

Comprehensive final exam study guide for NJIT PHYS 102 (Prof. Keun Hyuk "Ken" Ahn,
Section 005). Covers Chapters 1–9, with static equilibrium (Ch 9) and gravitation
(Ch 5 §5–7) emphasized.

**Final exam:** Wed Dec 16, 2026, 8:30–11:00 AM, ME 224 (working room — confirm when
Canvas posts it). Comprehensive, 2.5 hours, all multiple-choice on scantron, no
partial credit, 32% of grade.

## Features

- 36-item master topic checklist with progress bar (saved in your browser)
- Every chapter: big idea, concepts + formulas (KaTeX typeset math), worked examples,
  traps, and practice problems with tap-to-reveal answers
- Cumulative mixed practice set (11 final-style problems) — the practice exam, since
  no practice final was posted
- One-page formula sheet and exam tactics
- Beige-forward design with a manual dark-mode toggle (persisted in localStorage)

## Content source

Content is ported from the finalized study guide draft (Dec 5, 2026), built from the
verified Canvas inventory (syllabus, Files, announcements), the Exam 1/2/3 guides,
and the solved practice exams. Scope follows the draft exactly: Ch 1 through Ch 9
§1–4 plus Ch 5 §5–7; Ch 8 §4–8 is not in scope. No videos exist in Canvas — none
are listed here.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

React + Vite + Tailwind CSS. Deployed on Vercel.

## Collaborative features (Dec 14, 2026)
Live presence (anonymous names for guests, GitHub name/avatar when signed in),
GitHub sign-in, per-user checklist progress — same template as
math138-final-study-guide. To enable sign-in: create a GitHub OAuth app with
callback https://phys102-final-study-guide.vercel.app/api/auth/callback, set
GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET in Vercel env vars, redeploy.
Anonymous mode works before that.
