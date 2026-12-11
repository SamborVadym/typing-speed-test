# Typing Speed Test

Check how fast you type. Built with React 19, TypeScript and Vite.

**Live demo:** https://samborvadym.github.io/typing-speed-test/

- **Texts:** Paragraphs (short everyday stories, shown as real paragraphs; a space moves you to the next one) or Punctuation & numbers (random common words with capitals, commas, end marks and numbers). Each run gets a new random text. The text box shows 6 lines and keeps your current line near the top.
- **Time:** 30, 45 or 60 seconds (60 by default). Press **Start typing** (or Enter) and a 3-second countdown runs; then the timer starts and you type. The test ends when time is up or the text is done.
- **Stop on error** (on by default): a wrong key turns the letter red and the caret waits until you type the right one, like TypeRacer or Monkeytype's "Letter" mode. Turn it off to type on and fix mistakes with Backspace.
- **Live feedback:** correct letters turn white, wrong ones red, and letters you got wrong and then fixed turn green, so you can see where you made mistakes. The caret shows where you are. Time left, WPM and accuracy update as you type.
- **Results:** WPM, accuracy, correct characters, mistakes (wrong key presses, fixed ones included), time, and a "New personal best!" note. Raw WPM is shown only with Stop on error off, because with it on raw WPM always equals WPM.
- **Certificate:** after a test, **Get certificate** asks for your first and last name (English letters) and downloads a one-page PDF with your result. The name stays in `sessionStorage` and is never sent anywhere.
- **History:** your last 10 results and your best one, kept in `sessionStorage` (they last for the current browser tab).
- **Restart** keeps the same text; **New text** picks another one. Press Esc to restart from the keyboard.

WPM counts 5 characters as one word and only counts correct characters. Raw WPM counts everything you typed. Accuracy counts every keystroke, so a mistake you fixed still lowers it.

## Tech stack

- [Vite 8](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS 4](https://tailwindcss.com)
- [oxlint](https://oxc.rs/docs/guide/usage/linter) (arrow functions only, via `func-style`)
- [Jest 30](https://jestjs.io) + [@swc/jest](https://swc.rs/docs/usage/jest) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro), coverage threshold 95%
- GitHub Actions CI: lint, type check, tests with coverage and build
- Deployed to GitHub Pages on every push to `main`

## Getting started

Requires Node.js 22 or newer.

```bash
git clone https://github.com/SamborVadym/typing-speed-test.git
cd typing-speed-test
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command                 | What it does                          |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Start the dev server                  |
| `npm run build`         | Type check and build to `dist/`       |
| `npm run preview`       | Preview the production build          |
| `npm run lint`          | Lint with oxlint                      |
| `npm run typecheck`     | Type check with `tsc -b`              |
| `npm test`              | Run tests                             |
| `npm run test:coverage` | Run tests with the coverage threshold |
