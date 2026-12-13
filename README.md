# Kanban Board

A local-first Kanban board built with React, TypeScript, and Vite.
No backend. Your data is saved in your browser.

## Features
- Drag and drop between and within columns (HTML5 Drag and Drop API)
- Automatic persistence with localStorage
- Light and dark theme, saved across visits
- Empty states and input validation

## Tech stack
React 18 · TypeScript · Vite · CSS variables · GitHub Actions

## Design decisions
- **useReducer over multiple useState calls.** All board changes go through one reducer, so the rules live in one place and are easy to test.
- **Normalized state.** Tasks are stored in a lookup table, and columns store only IDs. Moving a task changes only the column arrays.
- **Storage versioning.** The storage key includes `v1`, so the data format can change later without breaking saved boards.
- **Pure reducer.** IDs are generated in the component and passed in as data.

## Run locally
```bash
npm install
npm run dev
```
