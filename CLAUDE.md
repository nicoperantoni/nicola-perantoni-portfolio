# Studio Devastante — project conventions

Static Astro site (TypeScript, GSAP, plain CSS) deployed on Vercel from `main`.
Reply to the owner in Italian.

## Commands

- `npm run dev` — local server on http://localhost:4321
- `npm run verify` — Prettier check, ESLint and `astro check`; run before every commit
- `npm run format` — format everything with Prettier
- `npm run build` — type check, then build to `dist/` (Vercel runs this too)

## Code

- **Comments in English, and only for the why.** Explain browser quirks, legal
  reasons, constraints from external services and non-obvious maths. Never
  describe what the code does. Keep the MIT attribution to Osmo in `src/lib/intro.ts`.
- **Visible text lives only in `src/i18n/ui.ts`**, in both Italian and English,
  together with page paths. Components read it through `useTranslations(lang)`.
- **Pages are thin.** `src/pages/**` only pick the language. Markup lives in
  `src/views/`, behaviour in `src/lib/`, and all styles in `src/styles/global.css`.
- **Animations**: GSAP, animating `transform` and `opacity` only where possible.
  Respect `reduced` from `src/lib/env.ts`.
- **Inline scripts** (`is:inline` in `BaseLayout.astro`) are only for work that
  must happen before first paint. Everything else goes in a bundled `<script>`.
- **Photos**: sources in `src/assets/photos/` (WebP), listed in
  `src/data/photos.ts`, rendered with `astro:assets` `<Picture>`.
- **Contacts**: email and phone number never appear in the HTML. They are
  assembled client-side by `src/lib/contacts.ts`.
- Formatting is Prettier's (`.prettierrc.json`). Don't hand-format against it.

## Workflow

- Every task gets its own branch from an up-to-date `main` (`feature/…`, `fix/…`, `chore/…`).
- Commit and push only when asked. Commit messages in Italian, like the history.
- On "pubblica": fast-forward into `main`, push, check the live site on
  https://devastante.studio, then delete the branch locally and on origin.
- Before publishing, compare `dist/` with the previous build when a change
  should not alter the output (refactors, formatting).
