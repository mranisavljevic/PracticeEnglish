# Quickstart: validate Level 3 Student Book

Prerequisites: `npm ci`; audio in `audio-source/level-3/sb/`.

1. Regenerate: `npm run build:catalog` → expect "4 books, 4 coming soon".
2. Automated: `npm run check` (typecheck, lint, vitest, catalogue validation) and `npm run test:e2e`.
3. Manual: `npm run dev` and `npm run dev:audio:real`; open `/`.
   - Level 3 shows the Student Book as a normal card; the Workbook stays greyed "coming soon".
   - Open it: 14 units "Unit N: Title"; Unit 1 lists tracks 2–5, Unit 14 lists 70–75; no track 1.
   - Play a track, return home: Continue card goes back to it.
   - Level 2 and Level 4 books look and behave as before.
4. Scanner: point at a Level 3 page; a recognised track number opens the right unit/track.

Details: [data-model.md](./data-model.md), [contracts/level-3-catalog.md](./contracts/level-3-catalog.md).
