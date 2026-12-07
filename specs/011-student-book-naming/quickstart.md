# Quickstart: Validate Student Book Naming

## Automated

```sh
npm run check
npm run test:e2e
```

Both must pass.

## Manual

```sh
npm run dev
```

At a 360px-wide viewport, for each of English, Español and Français:

1. Home: labels match [the contract](./contracts/book-naming-ui.md); each book title appears once.
2. Open an available student book: one heading, no subtitle, units listed.
3. Open a coming-soon book by URL (for example `/b/level-1-student-book`): one heading, no subtitle.
4. Nothing is clipped and the page does not scroll sideways.
5. Also open a unit page, a track page and the scan screen (from the book page's scan button). No screen says "textbook", "libro de texto" or "manuel" as a name for the book. English book titles and the French "Choisir manuellement" are fine.

Resume check: with a track already saved from a student book, reload Home and use Continue; it opens that track.
