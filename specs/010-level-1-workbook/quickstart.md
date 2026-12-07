# Quickstart: validate Level 1 Workbook

Prerequisites: `nvm use`, `npm ci`, audio in `audio-source/level-1/wb/`.

1. Regenerate: `npm run build:catalog` → "5 books, 3 coming soon, 375 tracks".
2. Automated: `npm run check` and `npm run test:e2e`.
3. Manual: set `VITE_AUDIO_BASE_URL=http://localhost:5174` in `.env.local`, run `npm run dev:audio:real` and `npm run dev`, open `/`.
   - Level 1 shows the Workbook as a normal card; the Student Book stays "coming soon".
   - The book lists "Unit 0: Welcome Unit" (tracks 2–5) through Unit 13 (53–56); no track 1.
   - Track 5 is the end of the Welcome Unit and track 6 starts Unit 1: check against the printed book.
   - Play a track, return home: Continue goes back to it.
4. Scanner: a track number on a workbook page opens the right unit and track.
5. Before release: `curl -I https://audio.practiceenglish.net/level-1/wb/002.mp3` succeeds; if not, run `scripts/deploy-audio.sh`.

Details: [data-model.md](./data-model.md), [contracts/level-1-workbook-catalog.md](./contracts/level-1-workbook-catalog.md).
