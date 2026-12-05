# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, with equal weight:

- **Pessoas físicas** facing a personal legal matter (family and succession, contracts, everyday civil rights). They often arrive anxious or unsure whether they even need a lawyer, and their job is to decide whether this office is trustworthy enough to make first contact.
- **Empresas** (partners, owners, managers) looking for preventive and strategic business counsel. Their job is to judge competence and seriousness quickly before reaching out.

A secondary, meta audience: lawyers and law offices who see the site as a portfolio piece. See Product Purpose.

## Product Purpose

A demonstration landing page for a fictional law office, **Vértice Advocacia & Consultoria**, built as a portfolio/template piece to show prospective law-office clients what their site could be. Inside the demo, the page's job is to turn a visitor into a first contact. Success for the demo is that a real office reads it as credible, compliant, and ready to adopt with their own name, areas and contacts.

## Positioning

Within the fiction: a close, strategic, human advocacy. The visitor is heard first, gets clear communication about possibilities and risks, and receives an approach tailored to their case, never a promise of outcome ("Estratégia, não fórmulas prontas").

## Operating Context

- Visitors arrive on mobile and desktop. Tests cover 360, 390, 768 and 1440 px widths.
- Path: hero → o escritório → áreas de atuação → nossa essência → FAQ → contact.
- First contact goes to **WhatsApp**: the form opens `wa.me` with a prepared message the visitor reviews and sends. The site sends and stores nothing. The number lives in the form's `data-whatsapp` attribute and is a placeholder (`5500000000000`) until an adopting office provides one.

## Capabilities and Constraints

- Stack: Vite, React 19 (React Bits `FadeContent`, license in `react-bits.LICENSE`), GSAP, plain CSS. Playwright tests in `tests/site.spec.js`.
- Practice areas shown: Direito Civil, Família e Sucessões, Direito Empresarial.
- Language: Brazilian Portuguese (`pt-BR`).
- Brazilian legal-advertising sobriety (OAB rules), inferred from the existing copy and still to be confirmed: no promises of results, no aggressive solicitation, no mercantilist language. The FAQ explicitly states results cannot be guaranteed.
- Privacy: the site must not collect or store personal data. Visitors are told not to include confidential information.
- **Open:** the WhatsApp number (placeholder until an adopting office provides one), the fees/first-consultation policy, and the office address.

## Brand Commitments

- Name: Vértice, "Advocacia & Consultoria", tagline "Direito com propósito".
- Voice: warm, serene, precise. Second person ("você"), short paired statements ("Segurança para decidir. Tranquilidade para seguir.").
- The footer must keep stating that this is a demonstrative layout and that names, areas and professional data are subject to validation by the office.

## Evidence on Hand

- No real lawyers, OAB registration numbers, clients, testimonials, case results, press, photos or statistics exist. Do not fabricate any of them. Use clearly marked placeholders if a section needs them.
- `/Advogacia.jpeg` is a reference image only, not used by the site (gitignored).

## Product Principles

1. **Trust before conversion.** Every element should lower the anxiety of making first contact, not pressure it.
2. **Honest by default.** No implied guarantees, fake proof, or claims an adopting office couldn't sign.
3. **Two doors, one voice.** Individuals and businesses both find their path without the site splitting into two tones.
4. **Template-ready.** Names, areas and contacts stay easy for a real office to swap in.
5. **Privacy first.** Contact is prepared on the visitor's side and handed off to WhatsApp. Nothing is stored.

## Accessibility & Inclusion

Keep the existing baseline: keyboard-operable menu with Escape, `aria-live` form status, labeled fields, and no horizontal overflow down to 360 px. Target WCAG 2.2 AA.
