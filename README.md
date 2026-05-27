# Lead Tracker

A single-page sales prospect tracker built with React + Vite + TailwindCSS.

## Features

- Add, edit, and delete prospects (delete requires confirmation)
- Filter the lead list by pipeline stage
- Stage counters at the top update in real time
- All data persisted to `localStorage` — no backend

## Getting started

```bash
npm install
npm run dev
```

## Stack

| Layer | Choice |
|-------|--------|
| UI framework | React 19 (Vite scaffold) |
| Styling | TailwindCSS v4 (Vite plugin, zero config) |
| State | React `useState` / `useMemo` |
| Persistence | `localStorage` |

## Architectural decisions

### 1. Single `useLeads` custom hook owns all state + persistence

All CRUD logic and the `localStorage` sync live in one place (`src/hooks/useLeads.js`). `App` only calls `addLead`, `updateLead`, `deleteLead` — it never touches `localStorage` directly. This boundary means swapping the storage layer (IndexedDB, a REST API) touches exactly one file.

The hook initialises from `localStorage` with a lazy `useState` initialiser (`useState(load)`), so the read happens once on mount, not on every render.

### 2. Controlled modal state expressed as three-value signal, not a boolean

`editing` is `null` (closed), `false` (open for new), or a lead object (open for edit). One state variable covers three UI modes with no extra `isOpen` flag. `LeadModal` receives a `lead` prop that is `null` for new or the object for edit — it does not care how the parent decided to open it.

Same pattern for `deleting`: `null` means no dialog; a lead object means "pending confirmation for this specific lead."

### 3. Stage metadata centralised in `constants.js`

`STAGES` is a single array that drives the filter bar, the form `<select>`, the badge colours, and the summary counters. Adding a new stage means one line in `constants.js` — no other file needs changing.

## What I'd improve with 3 more hours

1. **Search / sort** — a text input to filter by name or company, and column-style sort (value, date added) would make the list useful beyond ~20 prospects.
2. **Drag-to-reorder / kanban view** — the stage-filter UX currently hides cards; a kanban board (one column per stage) would make pipeline progression visible at a glance without clicking.
3. **TypeScript + Zod validation** — the form validation is manual today; typed form fields and a Zod schema shared between the form and the `useLeads` hook would eliminate a category of runtime bugs and make the data shape self-documenting.
