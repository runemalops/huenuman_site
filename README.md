# Huenuman Orfebrería — Site

Informative bilingual (es / en) site for **Huenuman Orfebrería Mapuche Contemporánea**, the
handcrafted Mapuche silverwork of **Sandra Huenumán León** — silversmith in Santiago de Chile.

Rebuilt from the original `huenumanorfebreria.cl` page: every photograph and both language
versions of the original copy are preserved, reorganised into a modern, culturally grounded
editorial design.

## Stack

- [Astro 7](https://astro.build) — static output, zero client framework
- Astro built-in **i18n routing** (`/` → Spanish, `/en/` → English)
- Self-hosted variable fonts via Fontsource: **Fraunces** (display) + **Inter** (body)
- `@astrojs/sitemap` with `hreflang` alternates

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the build
```

## Design direction

Editorial heritage — a silversmith's workshop at night:

| Token | Role |
| --- | --- |
| `--ink #14100d` | dominant field, warm near-black |
| `--paper #f3ece1` | raw-wool light sections |
| silver gradient | display type, the metal itself |
| `--copper #bf7a3e` | craft / process accent |
| `--cochineal #a92f24` | Mapuche textile red, used sparingly |
| `--chile-blue` + `--ochre` | Chilean flag accents in the *roots* section |

The recurring **gemil** (stepped cross) motif — taken from the pieces themselves — is tiled as
a band between sections and used as a watermark, giving the page a Mapuche visual signature
without decorative clichés.

## Structure

```
src/
  i18n/content.ts        # single source of truth for all bilingual copy
  layouts/BaseLayout.astro
  components/            # Header, Hero, Manifesto, Gallery, Symbolism, Craft, Pride, Footer
  pages/index.astro      # Spanish  /
  pages/en/index.astro   # English  /en/
  styles/global.css      # design tokens + primitives
public/images/           # photographs from the original site + Sandra's portrait (Sandrita)
```

## Content

All Spanish and English texts are the original ones published by the artist, plus a bilingual
glossary (*Simbología / Symbolism*) that expands the pieces named in the original captions:
**chaway, sikil, tupu, trapelacucha, gemil, kultrun**.

Contact details, WhatsApp, Facebook and Instagram links are carried over unchanged.

## Accessibility

- Semantic landmarks, single `h1`, ordered headings, skip link
- `lang`/`hreflang`/`canonical` per locale, localized `<title>` and meta description
- Keyboard-operable lightbox (`<dialog>`, arrow keys, Escape) and mobile menu
- `prefers-reduced-motion` respected for all reveal animations
- Body text contrast checked against WCAG AA on both grounds
