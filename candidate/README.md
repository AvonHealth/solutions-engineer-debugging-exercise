# Debugging Exercise — Candidate Instructions

**Time:** ~45 minutes

You're a Solutions Engineer. A clinic has filed a support ticket about their
scheduling calendar. You have the customer's report and a small toy version of
the scheduling app — a **React + TypeScript** frontend talking to a **Node
(Express) + TypeScript** backend. Your job is to **figure out what's going
wrong** and **communicate it well** — to the customer and to engineering.

This exercise is product-agnostic. You don't need any prior domain knowledge, and
you won't be judged on memorizing timezone trivia. We care about how you reason,
investigate, and communicate.

---

## What's in here

```
candidate/
├── BUG_REPORT.md             ← the customer's support ticket — start here
├── README.md                 ← this file
└── scheduling-toy/
    ├── server/               ← Node + Express backend
    │   ├── index.ts          ← API + console demo entry point
    │   ├── recurrence.ts     ← turns a recurring rule into occurrences
    │   ├── appointments.ts   ← sample recurring appointments
    │   ├── types.ts
    │   └── recurrence.test.ts ← existing test suite (Vitest)
    └── src/                  ← React + Tailwind frontend
        ├── App.tsx
        ├── api.ts            ← fetches GET /api/appointments
        ├── format.ts         ← formats UTC → clinic local time
        └── components/       ← calendar UI
```

## Setup

```bash
cd scheduling-toy
npm install
```

## Running it

```bash
npm run dev      # starts the API (:8787) and the React app (:5173) together
# then open http://localhost:5173
```

Two faster options if you'd rather not use the browser:

```bash
npm run demo     # prints the full schedule to the console
npm test         # runs the existing Vitest suite
```

You're free to read, run, modify, and add to the code however you like. Think out
loud as you go — we want to follow your reasoning.

---

## Your deliverables

By the end, walk us through:

1. **Diagnosis.** What is the bug, and what is the root cause? Show us how you
   confirmed it, not just the conclusion.

2. **A reply to the customer (Dana).** Answer her three questions — what
   happened, whether her other appointments are affected, and when it'll be
   fixed. Write it the way you'd actually send it.

3. **A bug report for engineering.** Give the team what they need to fix it
   efficiently and confidently.

A fix in code is welcome if you have time, but it is **not** required — diagnosis
and communication matter most.
