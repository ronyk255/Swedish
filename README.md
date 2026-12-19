# Svenska Academy: Swedish Learning Guide

A browser-based Swedish course that takes you from zero to advanced, with audio on every Swedish line.

**Live site:** https://ronyk255.github.io/Swedish/

## What's inside

- **Learning path**: 34 ordered lessons (Start → A1 → A2 → B1 → B2 → C1), each with rules, a reference table, audio examples, tips, common mistakes and a self-check quiz.
- **Verb Lab**: 200+ verbs (all groups, strong verbs, s-verbs, modals, reflexive and particle verbs). Each has its principal forms, 8 conjugated tenses for every pronoun, and example sentences in present, past, perfect and future.
- **Word Bank**: 219 nouns (en/ett with all four forms), 96 adjectives (with comparison), plus pronouns, question words, prepositions, conjunctions, adverbs, numbers and time words. All have example sentences.
- **Phrasebook, dialogues and reading**: 158 situational phrases and idioms, role-play dialogues, and graded texts with comprehension questions.
- **Practice Arena**: spaced-repetition flashcards, multiple choice, tense trainer, conjugation drill, sentence builder (V2 word order), dictation, listening quiz, en/ett drill, adjective agreement, a speaking coach (speech recognition) and a 60-second blitz.
- **Progress**: XP, streaks, an activity heatmap, memory boxes, and settings (audio speed, daily goal, light/dark theme, export/import).

The previous dashboard is still available as `classic.html`, along with the question bank and the verb and adjective tests.

## Files

- `index.html`: the Academy app (hash routes like `#/verbs`, `#/lesson/past`)
- `academy/data_*.js`: course content (verbs, nouns, words, phrases, lessons)
- `academy/model.js`: data model and auto-conjugation
- `academy/academy.js`, `academy/academy.css`: the app and its design
- `academy/tools/build_audio.py`: generates MP3s for every Swedish string (edge-tts, `sv-SE-SofieNeural`)

## Adding content or audio

1. Add rows to the `academy/data_*.js` files.
2. Run `python academy/tools/build_audio.py` from the repo root (needs Node.js and `pip install -U edge-tts`).
3. Commit and push. GitHub Pages redeploys automatically.

Anything without an MP3 falls back to the browser's Swedish speech voice.

## Hosting

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`. Progress is saved in each browser's localStorage. Use Progress → Export to move it between devices.
