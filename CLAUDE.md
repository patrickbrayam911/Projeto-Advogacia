# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Vite dev server on 0.0.0.0
npm run build          # production build to dist/
npm run preview        # serve the build
npm test               # Playwright suite (starts its own dev server on port 5197)
npx playwright test -g "menu móvel"   # run a single test by name
```

Playwright reuses an already-running server on port 5197 outside CI. There is no linter or formatter configured.

## Architecture

This is a single-page landing site for **Vértice Advocacia**, a fictional law office built as a demo/portfolio piece. It has no router and no build-time components. `index.html` is the source of truth for all markup and copy (pt-BR).

- **`index.html`**: every section is static HTML: hero (with an inline SVG of the scales of justice), values strip, `#escritorio`, `#atuacao`, `#diferenciais`, FAQ (`<details>`), and `#contato` with the form. Nav links and tests depend on these anchor ids.
- **`script.js`**: vanilla JS for the mobile menu (aria-expanded, Escape, closes at ≥701px), the footer year, and the contact form. The form **does not send anything itself**. It builds a message and opens `https://wa.me/<number>?text=…` in a new tab. The number comes from `data-whatsapp` on `#contact-form` and is a placeholder. If `window.open` is blocked, it reveals the `#whatsapp-fallback` link.
- **`main.jsx`**: React is used only as an animation island. At load it takes `.hero-art` and `.about-visual` out of the static DOM, then re-mounts their original `innerHTML` inside `<FadeContent>` with the same className. Any change to those two blocks must still survive this innerHTML round-trip: no event listeners attached beforehand, and keep `aria-hidden` on the hero art.
- **`FadeContent.jsx`**: a vendored React Bits component (GSAP + ScrollTrigger, SVG noise masks). It starts with `visibility:hidden`, and tests assert that it ends at opacity 1, including under `prefers-reduced-motion`. The license is in `react-bits.LICENSE` and must stay.
- **`styles.css`**: minified-style CSS with one long rule line plus media queries at 1600/1000/700px and reduced motion. The design tokens are the `:root` vars (`--bg`, `--gold`, `--serif` Cormorant Garamond, `--sans` DM Sans, self-hosted via `@font-face` at the top of the file). The about visual, card tops, essence section and contact background use photos from `public/images/` (WebP, made with `sharp` from the originals in `design/imagens-originais/`, which are not served). The hero keeps its SVG on purpose. Static assets live in `public/` and are served from the site root: self-hosted fonts in `public/fonts/`, `favicon.svg` and `apple-touch-icon.png`, and generated images in `public/images/` (prompts in `prompt.md`). The `og:image` meta must become an absolute URL at deploy.

## Tests

`tests/site.spec.js` checks layout at 360/390/768/1440px (no horizontal overflow, every `#hash` link resolves, no page errors), the mobile menu, the FAQ, the WhatsApp hand-off (with `window.open` stubbed) plus its blocked-popup fallback, and reduced motion. Tests select by Portuguese visible text and labels, so copy changes usually require test updates.

## Product constraints

Read `PRODUCT.md` (Impeccable product context) before design or copy work. Key points:
- Never fabricate lawyers, OAB numbers, testimonials, results, or statistics.
- Never imply guaranteed outcomes (OAB advertising sobriety).
- Store no user data.
- Keep the footer disclaimer that this is a demonstrative layout.

The Impeccable design skill lives in `.claude/skills/impeccable/`.
