# Gestral Design System v2

## 1. Concept

Gestral's visual language is a **deconstructed design tool UI**. The reference point is Figma — specifically Figma Web, which has no top toolbar and instead puts everything into a left rail. Gestral is not a skin of Figma; it borrows Figma's structural vocabulary and scatters those motifs deliberately through an otherwise original layout.

The result should feel like: *an interface built by someone who lives in design tools — and can't quite help it showing.*

---

## 2. Layout Structure

The global shell has two regions.

### Left rail (always present)

- **Top:** header block — title with a small emerald dot, parent breadcrumb context above it on nested pages
- **Middle:** labelled panel sections — navigation, or a table of contents. The consumer supplies labels and items.
- **Bottom:** icon rail for consumer-supplied links and actions

### Canvas (everything else)

- Neutral-gray ground (`neutral-100`; `stone-950` in dark mode)
- Content regions are introduced with a **frame label**: a small uppercase tag with an emerald square-outline prefix, like Figma's artboard labels
- Embedded Figma iframes are wrapped in a styled artboard container (emerald border, frame label floating above)

There is no persistent right panel. No top toolbar. Navigation, context, and ToC all live in the left rail.

### Rail pairing convention

- **Canvas + CanvasRail** (collapsed SiteRail) — leaf pages. Deconstructed, artboard-heavy: embedded content wrapped in `Artboard`, pannable/zoomable `Canvas`.
- **Page** (expanded SiteRail, no CanvasRail) — top-level index pages: hero title and a `PreviewCard` grid on a plain content surface.

`CanvasRail`'s panel section labels ("Layers", "Info") are presentation copy only — they don't imply a `Page` component is present.

---

## 3. Navigation Behaviour

| Context | Header title | Crumb above | Panel content |
|---------|-------------|-------------|---------------|
| Index page | Section name | Parent, if any | Sibling pages |
| Leaf page | Page title (truncated) | Path to the page | Table of contents |

Page names, hierarchy and what each section means belong to the consumer.

---

## 4. Typography

Three typefaces, three semantic roles — never mixed within the same element.

| Token | Face | Role | Usage |
|-------|------|------|-------|
| `font.display` | **Kombi** (custom, uppercase only) | Display | Major headings, frame labels, header title |
| `font.ui` | **Plus Jakarta Sans** | UI / Chrome | Nav labels, card metadata, body copy, captions |
| `font.editorial` | **Lora** | Editorial | Longform prose only |

Type scale follows Tailwind v4's fluid scale. No bespoke sizes outside the scale.

### Kombi font-face declaration

Kombi is a local font asset. The files live at `src/fonts/Kombi-Regular.{woff2,woff,otf}`. The `@font-face` declaration in `src/styles/global.css`:

```css
@font-face {
  font-family: 'Kombi';
  src: url('../fonts/Kombi-Regular.woff2') format('woff2'),
       url('../fonts/Kombi-Regular.woff') format('woff');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}
```

The `font-display` token resolves to `Kombi` with `system-ui` as the system fallback. The `font-ui` token resolves to `Plus Jakarta Sans` with `system-ui` fallback. The `font-editorial` token resolves to `Lora` with `Georgia` fallback.

---

## 5. Colour

### Accent

The brand colour, emerald by default (`oklch(69.6% 0.17 162.48)`). Primary interactive states use it as-is on light surfaces and a lighter step on dark ones.

Every step (`accent-default`, `-active`, `-subtle`, `-border`, `-text`) is derived from the single `--brand` custom property with CSS relative colour: a fixed lightness per step and a chroma ratio, so changing `--brand` re-themes the whole system. See **Theming** below.

### Surfaces — light mode

| Role | Value |
|------|-------|
| Canvas | `neutral-100` |
| Rail / chrome | `white` |
| Editorial | `neutral-50` |
| Hairline borders | `stone-200` (chrome), `neutral-200` (canvas) |
| Emphasis borders | `stone-300` |

### Surfaces — dark mode

| Role | Value |
|------|-------|
| Canvas | `stone-950` |
| Rail / chrome | `stone-900` |
| Editorial | `stone-900` |
| Hairline borders | `stone-700` (chrome), `stone-800` (canvas) |
| Emphasis borders | `stone-600` |

### Interaction colours

| Palette | Light | Dark | Role |
|---------|-------|------|------|
| `accent` | `--brand` (emerald) | lighter step of the brand | Primary interactive states |
| `secondary` | `--brand-secondary` (brand hue +160°) | lighter step | Secondary interactive states |
| `input` | `--brand-input` (brand hue +100°) | lighter step | Default for form and input controls |
| `selection` | aliases of `accent`, `input`, `secondary` | same | Decorative selection affordances (e.g. `Artboard`, `Connector`) |
| `status` | amber (`warning`), red (`danger`) | same, lighter | State of the thing shown. Always paired with words, never colour alone |

### Theming

`tokens.css` takes three inputs, all set on `:root` after the theme is imported:

| Property | Default | What it does |
|----------|---------|--------------|
| `--brand` | `oklch(69.6% 0.17 162.48)` (emerald) | The accent colour. Every `accent-*` step derives from it. |
| `--brand-input` | brand hue +100° | Seed for the `input` slot. Set it directly to pick another hue. |
| `--brand-secondary` | brand hue +160° | Seed for the `secondary` slot. The two rotations keep the three slots at least 60° apart. |
| `--brand-text` | unset | Replaces the light-mode `accent-text` step, for a brand too light to pass text contrast. |

Lightness per step is fixed, so contrast holds for any hue, but a very light brand (yellow) can still miss it for text. That is what `--brand-text` is for. A nested override of `--brand` does not re-derive tokens that `:root` already resolved. Everything else in `tokens.css` is internal and may change.

### Contrast

Text needs 4.5:1 and marks that carry meaning need 3:1, in both modes.

- `accent-default` is a fill, not text: it is about 2.5:1 on light surfaces. Use `accent-text` for coloured text and underlines. The pale icons on an accent fill (`Comment`, `PreviewCard`) are a deliberate exception: they fall below 3:1, accepted for the look.
- `chrome-border-emphasis` is decorative. Outlines and lines that carry meaning use `chrome-border-strong`.
- `status` values are literal `oklch`, the one exception to palette steps: no stock step passes as both a fill and a mark.

### Mode

Follows the system preference (`prefers-color-scheme`); the library ships no manual toggle. Both modes are fully specified — no partial dark mode support.

---

## 6. Figma Motifs

These specific Figma UI elements appear as design motifs. Use them where they earn their place; don't force them everywhere.

| Motif | Usage in Gestral |
|-------|-----------------|
| **Layer/node tree** | Left rail panel — most direct structural reference |
| **Frame labels** | Small uppercase tag with square-outline prefix, floated above content sections. Kombi typeface. |
| **Artboard containers** | On post pages, wrapping embedded Figma iframes. Emerald border, frame label outside-top-left. |
| **Panel section labels** | "Pages" / "Layers" — muted, uppercase, small, above the node tree |
| **Icon rail** | Bottom of left panel. Compressed version of Figma's left icon strip. |
| **PreviewCard thumbnails** | Cards on the home grid carry a layer name in small text above the thumbnail image |

`Comment` borrows the comment bubble as an inline annotation in prose.

**Motifs intentionally not used:** toolbar, properties inspector (right panel), cursor presence, component badges.

---

## 7. Motion

Transitions should be used **extremely sparingly**. Gestral should feel snappy, like a design tool — state changes (hover, focus, selection) register instantly. Default to no transition at all; states just change.

Do not add `transition-*` utilities as a default habit on interactive elements. If a transition is genuinely warranted, justify it against this principle first.

---

## 8. Token Naming Philosophy

Surface tokens are organised in three semantic zones that map directly to the layout:

| Zone | Scope |
|------|-------|
| `chrome.*` | Left rail, borders, panel surfaces |
| `canvas.*` | Page content area |
| `editorial.*` | Longform prose (Lora) |

Interaction palettes (`accent`, `secondary`, `input`, `selection`) cut across the zones.

The code is the source of truth:

- Semantic colour, font and icon-size values are hand-authored as CSS custom properties in `src/styles/tokens.css`, pointing at Tailwind palette variables.
- The text, radius and spacing scales live in `src/lib/{textScale,radiusScale,spacingScale}.ts`.
- `generated.css` is built from both and is never edited by hand.
- `scripts/export-figma-tokens.mjs` exports the result for Figma. Tokens flow from code to Figma, not back.

Dark mode overrides the same token names inside a `prefers-color-scheme: dark` block.

**No token references a visual metaphor from v1** (mat, paper, marking, graphite, ink, stencil). These are fully removed.

---

## 9. Token Reference

`src/styles/tokens.css` is canonical; this table is a map of it. Values are Tailwind palette steps, except the brand-derived colours, which show the step's lightness (`L`) and take their hue from the named input.

### Semantic colour tokens

| CSS property | Light | Dark |
|-------------|-------|------|
| `--color-chrome-surface` | white | stone-900 |
| `--color-chrome-surface-hover` | stone-100 | stone-800 |
| `--color-chrome-active` | stone-100 | stone-800 |
| `--color-chrome-border` | stone-200 | stone-700 |
| `--color-chrome-border-emphasis` | stone-300 | stone-600 |
| `--color-chrome-border-strong` | stone-500 | stone-500 |
| `--color-chrome-muted` | stone-100 | stone-800 |
| `--color-chrome-muted-hover` | stone-200 | stone-700 |
| `--color-chrome-text-primary` | stone-900 | stone-50 |
| `--color-chrome-text-secondary` | stone-600 | stone-200 |
| `--color-chrome-text-muted` | `oklch(0.54 0.013 58.071)` | stone-300 |
| `--color-canvas-surface` | neutral-100 | stone-950 |
| `--color-canvas-muted` | neutral-200 | stone-900 |
| `--color-canvas-border` | neutral-200 | stone-800 |
| `--color-canvas-text-primary` | neutral-900 | stone-100 |
| `--color-canvas-text-secondary` | neutral-700 | stone-400 |
| `--color-canvas-text-muted` | neutral-600 | stone-500 |
| `--color-editorial-surface` | neutral-50 | stone-900 |
| `--color-editorial-text-primary` | neutral-800 | stone-200 |
| `--color-editorial-text-secondary` | neutral-600 | stone-400 |
| `--color-accent-default` | `--brand` | brand, L 0.765 |
| `--color-accent-active` | brand, L 0.979 | brand, L 0.262 |
| `--color-accent-subtle` | brand, L 0.95 | brand, L 0.508 |
| `--color-accent-border` | brand, L 0.905 | brand, L 0.432 |
| `--color-accent-text` | brand, L 0.508 (or `--brand-text`) | brand, L 0.845 |
| `--color-secondary-default` | `--brand-secondary`, L 0.541 | L 0.702 |
| `--color-secondary-subtle` | L 0.943 | L 0.432 |
| `--color-secondary-border` | L 0.894 | L 0.432 |
| `--color-secondary-text` | L 0.491 | L 0.811 |
| `--color-secondary-on` | white | L 0.283 |
| `--color-input-default` | `--brand-input`, L 0.623 | L 0.707 |
| `--color-input-active` | L 0.97 | L 0.282 |
| `--color-input-subtle` | L 0.932 | L 0.488 |
| `--color-input-border` | L 0.882 | L 0.424 |
| `--color-input-text` | L 0.488 | L 0.809 |
| `--color-selection-input` | `input-default` | same |
| `--color-selection-secondary` | `secondary-default` | same |
| `--color-selection-accent` | `accent-default` | same |
| `--color-selection-input-text` | `input-text` | same |
| `--color-selection-secondary-text` | `secondary-text` | same |
| `--color-selection-accent-text` | `accent-text` | same |
| `--color-status-warning` | `oklch(0.55 0.13 60)` | `oklch(0.78 0.15 80)` |
| `--color-status-warning-on` | white | `oklch(0.22 0.04 70)` |
| `--color-status-danger` | `oklch(0.56 0.2 27)` | `oklch(0.68 0.19 25)` |
| `--color-status-danger-on` | white | `oklch(0.2 0.04 25)` |

### Typography tokens

| Token | CSS property | Value |
|-------|-------------|-------|
| `font.display` | `--font-display` | Kombi |
| `font.ui` | `--font-ui` | Plus Jakarta Sans |
| `font.editorial` | `--font-editorial` | Lora |

### Radius tokens

| Token | CSS property | Value |
|-------|-------------|-------|
| `radius.sm` | `--radius-sm` | 4px |
| `radius.md` | `--radius-md` | 6px |
| `radius.lg` | `--radius-lg` | 8px |
| `radius.pill` | `--radius-pill` | 9999px |

### Type and spacing scales

See `src/lib/textScale.ts` and `src/lib/spacingScale.ts`.
