# Data Model: Student Book Naming and Single Book Title

No data changes.

| Item | Status |
|---|---|
| `Book.type` / `ComingSoonBook.type` (`textbook` \| `workbook`) | Unchanged internal value; `textbook` is displayed as "Student Book" |
| `title` | Unchanged; the only book title shown |
| `titleTranslations` on books | Kept in the catalogue, no longer displayed |
| `titleTranslations` on units | Unchanged and still displayed |
| Saved progress (`pe.progress`), routes, analytics `book_type` | Unchanged |
