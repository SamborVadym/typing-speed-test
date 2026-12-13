# CLAUDE.md

A typing speed test: pick a text and a time, type, and see WPM and accuracy. Client-only React app deployed to GitHub Pages.

This file holds only what you can't learn from the code. Don't add a map of the folders or a list of commands: read the code, `package.json` and `.github/workflows/` instead. If a rule can be checked by oxlint, TypeScript, Jest or CI, put it there and not here (that is why arrow functions and "sessionStorage, never localStorage" are lint rules, not lines in this file).

## How Vadym wants the code

- Components only render. State, effects and event handlers go into a custom hook in `src/hooks/`; pure logic goes into `src/utils/` and gets unit tests. When a component starts to hold logic, move it out.
- Types live in `src/types/`, one file per domain (`session`, `results`, `settings`, `certificate`, …), and are imported from there. Only a component's own props (and class state) type stays in the component file, and only while no other file uses it. Before adding a type, check `src/types/` for one that already fits.
- Tests use Jest, not Vitest. They live in the top-level `test/` folder, mirroring `src/` (`src/utils/x.ts` → `test/utils/x.test.ts`), never next to the code. A test placed in `src/` is silently not run.
- Keep coverage at 95% or more; CI fails below the thresholds in `jest.config.js`.
- npm only (no pnpm or yarn here). Don't add a dependency without saying why.

## Product decisions

- Client-only: no backend, accounts or shared leaderboard unless Vadym asks.
- WPM counts 5 characters as a word and only correct characters; raw WPM counts all typed ones. Accuracy counts every keystroke, so a fixed mistake still lowers it.
- Texts: short paragraphs (the default) and common words with punctuation and numbers. Vadym dropped the plain Words mode and the 15s time (times are 30/45/60s, 60s is the default). Paragraphs are written for this app (`src/data/words.ts`). Don't copy quotes or text from books, songs or other sites. A paragraph break is typed as a space, not Enter.
- "Stop on error" is on by default (Vadym's choice): a wrong key is counted but not accepted, so the caret waits for the right letter.
- Certificate: drawn on a canvas and saved as a PDF with jsPDF (loaded only on click). It is in English, and names must be English letters (Vadym's choice). It is a personal result, not a verifiable certificate.
- After a test the results list the words with mistakes and the letters missed most. "Practice these words" builds a text from those words; practice runs are not saved to history and give no certificate.
- Light theme works by turning the slate scale around in `src/index.css` (class `light` on `<html>`), so components keep their usual dark-theme classes. Use slate/amber/emerald/rose colours, or add the new shade to that block.
- Phones: below 640px the text box shows 4 shorter lines so it stays visible above the on-screen keyboard; on touch screens the typing area scrolls to the top on focus, and the Esc tip is hidden. Real phone keyboards (IME, autocorrect) can't be tested in CI; check them on a device.
- The timer never starts on a key press (Vadym: one stray key must not start it). "Start typing" (or Enter) runs a 3-second countdown, then the timer starts and typing begins; keys before that are ignored. Esc, Restart, New text and any setting change cancel back to the Start button.
- Settings and results history live in `sessionStorage`, so they last for one browser tab.

## How to work with Vadym

- Reply in English, even when Vadym writes in Ukrainian, unless Vadym asks for Ukrainian.
- Questions and investigations are read-only. When asked why something happens or how something works, read the code, run it if needed, and report what you found. Change nothing until a change is requested.
- Before a non-trivial change, state a short plan. Keep each PR to one topic.
- Before saying a task is done, run the same checks as `.github/workflows/ci.yml` and report failures as they are.
