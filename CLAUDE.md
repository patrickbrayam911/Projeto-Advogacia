# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Vite dev server on 0.0.0.0
npm run build          # production build to dist/
npm run preview        # serve the build
npm run format         # Prettier (CI runs npm run format:check)
npm run verificar:publicacao   # fails while template placeholders remain (not run in CI on purpose)
npm test               # Playwright suite (starts its own dev server on port 5197)
npx playwright test -g "menu móvel"   # run a single test by name
```

Playwright reuses an already-running server on port 5197 outside CI. Prettier formats HTML, CSS and JS (`.prettierrc.json`, HTML whitespace `ignore`; Markdown is excluded). There is no linter. GitHub Actions (`.github/workflows/ci.yml`) runs format check, build and tests on pushes to `main` and on PRs.

## Architecture

This is a landing site for **Vértice Advocacia**, a fictional law office built as a demo/portfolio piece. It has no router and no build-time components. `index.html` is the source of truth for all markup and copy (pt-BR). A second page, `privacidade.html` (privacy policy template), shares the header, footer, `styles.css` and `script.js`. Both are listed as inputs in `vite.config.js`, so a new page must be added there too.

- **`index.html`**: every section is static HTML: hero (with the inline SVG `.vertex-mark`, a signature drawn from the V wordmark that replaced the scales of justice on purpose), `#escritorio`, `#responsavel` (the responsible lawyer, all bracketed placeholders), `#atuacao`, `#diferenciais`, `#duvidas` (FAQ with `<details>`), and `#contato` with the form and office details. Template fields an adopting office must fill (address, e-mail, OAB registration in the footer, privacy-page contacts) are written in `[brackets]`; never replace them with invented data. Nav links and tests depend on these anchor ids.
- **`script.js`**: vanilla JS for the mobile menu (aria-expanded, Escape, closes at ≥961px; the hamburger menu runs up to 960px), the sticky header (`.is-stuck` once scrolled; `.is-hidden` while scrolling down, never while the menu is open or focus is inside it), nav `aria-current` for the section in view, closing the menu on an outside tap, the footer year, and the contact form (set up only when `#contact-form` exists). The form **does not send anything itself**. It builds a message and opens `https://wa.me/<number>?text=…` in a new tab. The number comes from `data-whatsapp` on `#contact-form` and is a placeholder. If `window.open` is blocked, it reveals the `#whatsapp-fallback` link.
- **Entrance reveal**: an inline script in `<head>` adds `.js` to `<html>`. `.js .reveal` (on `.hero-art` and `.about-visual`) starts at opacity 0 with a blur, and `script.js` adds `.is-visible` through an IntersectionObserver. The hero's `.vertex-mark` has its own CSS sequence keyed on `.hero-art.is-visible` (beams descend via `clip-path`, `vm-*` classes in the SVG, a 12s lamplight sweep paused with `.is-paused` off screen, and a pointer tilt through `--px`/`--py` and `.is-tilting` from `script.js`, fine pointers only). Under `prefers-reduced-motion` the CSS forces it visible, and tests assert opacity 1 in both cases. There is no framework. Runtime JS is `script.js` plus **`hero-3d.js`**, a three.js scene of the vertex mark as a bronze sculpture (geometry and materials from the img2threejs spec in `design/3d/object-sculpt-spec.json`). `script.js` lazy-imports it after `load` only with hardware WebGL2 (software renderers such as SwiftShader/llvmpipe are refused), no reduced motion and no data saver; it then adds `.has-3d` (hides `.vertex-mark`) and `.is-3d-ready` (fades in `.hero-canvas`). On failure the SVG returns. `?hero3d` forces the 3D path, which the tests use because headless Chromium has no GPU. The scene renders only on screen and reads the pointer from `--px`/`--py`.
- **Practice cards** carry `data-area`. Clicking one preselects `#area`, scrolls to the form, focuses the form itself (not an input, so phones don't open the keyboard) and announces the subject in `#form-status`. The form is `novalidate`: `script.js` shows pt-BR errors under each field (`#name-error`, `#area-error`, with `aria-invalid`); when the popup is blocked the fallback link becomes the filled button and the submit button turns outline. While `data-whatsapp` is the placeholder `5500000000000`, the form runs in **demo mode**: it shows the prepared message (also previewed live in `#message-preview-text`) and never calls `window.open`. Tests that need the real hand-off call `useRealNumber(page)` first. The success message reads the reply time from `data-response-time`. On phones, `.mobile-cta` (a fixed contact bar) shows while neither the hero, `#contato` nor the footer is on screen.
- **`styles.css`**: Prettier-formatted CSS split by `/* ── Section ── */` comments, with media queries at 1600/1000/700px and reduced motion. The `:root` custom properties are the palette from DESIGN.md (`--bg`, `--stone-*`, `--card-*`, `--gold*`, `--bronze-*`, `--ivory-*`, `--muted`, `--dim`, `--line*`) plus `--serif` (Cormorant Garamond) and `--sans` (DM Sans), self-hosted via `@font-face` at the top of the file. Use the variables. The only literal colors left are glow, veil and wash effect values. The about visual, card tops, essence section and contact background use photos from `public/images/` (WebP, made with `sharp` from the originals in `design/imagens-originais/`, which are gitignored and kept only locally). The hero keeps an SVG mark (not a photo) on purpose; on capable devices `hero-3d.js` replaces it with the 3D sculpture. Static assets live in `public/` and are served from the site root: self-hosted fonts in `public/fonts/`, `favicon.svg` and `apple-touch-icon.png`, and generated images in `public/images/` (prompts in `prompt.md`). The `og:image` meta must become an absolute URL at deploy.

## Tests

`tests/site.spec.js` checks layout at 360/390/768/1440px (no horizontal overflow, every `#hash` link resolves, no page errors), the mobile menu, the FAQ, the WhatsApp hand-off (with `window.open` stubbed) plus its blocked-popup fallback, reduced motion, the 3D hero (SVG stays without a GPU, `?hero3d` mounts the canvas, nothing under reduced motion), an axe scan (`@axe-core/playwright`, WCAG 2.2 AA + best practices) at 390/1440px, the skip link, menu focus return, and the no-JS state (submit button ships `disabled` and `script.js` enables it). Tests select by Portuguese visible text and labels, so copy changes usually require test updates.

## Product constraints

Read `PRODUCT.md` (Impeccable product context) before design or copy work. Key points:
- Never fabricate lawyers, OAB numbers, testimonials, results, or statistics.
- Never imply guaranteed outcomes (OAB advertising sobriety).
- Store no user data.
- Keep the footer disclaimer that this is a demonstrative layout.

The Impeccable design skill lives in `.claude/skills/impeccable/`.
