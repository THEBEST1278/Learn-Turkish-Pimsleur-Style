# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Turkish:** standard Istanbul Turkish as people say it today, in everyday situations. With
  people you don't know, the polite *siz*; with friends, children and family, *sen*. Say in the meaning
  which one a phrase is: `(politely)` or `(to a friend)`.
- **Spelling:** ordinary Turkish spelling, with all its letters (ç ğ ı İ ö ş ü), and the apostrophe
  before an ending on a name (*İstanbul’da*). â only where the dictionary writes it (*kâğıt*, *hâlâ*).
  No stress marks: `app/lang.js` knows where the stress falls. Write numbers as words (otuz, not 30).
- **Names:** a line with the speaker's name is written `{Emre|Elif}`, so each voice says its own.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word said
  otherwise than spelled goes in its `SAID` table (`'saat': 'sa-AT|sa-at'`), and a word stressed off
  the last syllable in its `STRESS` table (`'ankara': 3`, counted from the end).
- **Notes:** a note can have Turkish in it, in [square brackets]; the Turkish voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
