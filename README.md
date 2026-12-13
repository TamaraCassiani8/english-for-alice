# English for Alice

A small static website to practise English, comparing Italian, Spanish and English. It is an extra way to practise, used alongside lessons and speaking practice. The page text is in Italian, the practice content is English.

Live site: https://tamaracassiani8.github.io/english-for-alice/ (GitHub Pages, branch `main`).

## Files

- `index.html`: the page. Scripts load in this order: `shared.js`, the topic files, `app.js`. **The order of the topic scripts is the order of the topic menu.**
- `css/style.css`: the look
- `js/app.js`: the engine (topic menu, tabs, games, audio, results, sharing)
- `js/topics/shared.js`: `TOPICS`, the `P()` helper and shared explanation texts
- `js/topics/*.js`: the content, one file per topic
- `favicon.svg`
- `fonts/`: the Quicksand font (SIL Open Font License), loaded by `css/style.css`

Plain `<script>` tags, no build step, no modules, so the site also works when opened from a local file. Do not put personal data in the code: the repository is public.

## How a topic is built

Each topic file does `TOPICS.push({id, title, theory, cards, modes})`.

- `theory.rules`: the rule boxes in the **Basi** tab, `[n, title, body, gameKey]`. The number is not shown on screen. The last item is the game the "Gioca" button opens.
- `theory.tables`: tables in Basi. `say:[column]` adds a 🔊 button to those columns.
- `cards`: the sentences in the **Confronta** tab: `{n, emoji, it:[], es:[], en:[]}`, each a list of `P(text, role, why, isGap, group)`. Parts that share a `group` are a difference between the languages. Parts with no group are not a difference, and the card says so.
- `modes`: the games in **Gioca**. Multiple choice is `{emoji, title, sub, q:[{p, a, w:[wrong, wrong], why, say?}]}`, 10 questions each. `tint:true` colours his (blue) and her (purple). `hint:true` with `q.who` shows who it is about. `q.agenda` shows a sample diary above the question. `kind:"say"` is a say-it-aloud game with no score.
- Card numbers `n` are global and progress is saved by card, so new cards get the next free number and existing numbers are never changed or reused.

## Conventions

- Explanations are in Italian, English examples in British English, no em dashes.
- Every explanation must be true in general, not just in the example. Avoid absolute claims ("never", "only") unless they really are. When a wrong answer is a spelling or capital-letter error, the explanation says so.
- English days, nationalities and languages are capitalised. Italian and Spanish ones are not.
- Audio is the device's own voice (speech synthesis), on demand. Nothing is recorded or sent anywhere.
- Results are saved only in the browser of the person using it (`localStorage` key `english-detective-v1`, kept so existing progress is not lost).

## Publishing

1. Bump the `?v=` number on the css, js and favicon links in `index.html`, so browsers do not keep serving old copies.
2. Commit and push to `main`. The site updates in 1 to 2 minutes (hard refresh if the old version shows).
3. Ask the owner before pushing.

## Ideas parked for later

More topics (articles, plural -s, do/does, there is/are, adjectives, present continuous, prepositions), recorded audio instead of device voices, a "my own sentences" feature, colouring his/her on the older cards.
