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

Tailwind emerald palette. Primary interactive states use `emerald-500` on light surfaces, `emerald-400` on dark surfaces.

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
| `accent` | `emerald-500` | `emerald-400` | Primary interactive states |
| `secondary` | `violet-600` | `violet-400` | Secondary interactive states |
| `input` | `blue-500` | `blue-400` | Default for form and input controls |
| `selection` | blue, purple, emerald `500` | same families, `400` | Decorative selection affordances (e.g. `Artboard`) |
| `status` | amber (`warning`), red (`danger`) | same, lighter | State of the thing shown. Always paired with words, never colour alone |

No purple that visually references Figma's brand. Violet is distinct enough to serve as the secondary palette.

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

`src/styles/tokens.css` is canonical; this table is a map of it. Values are Tailwind palette steps.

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
| `--color-accent-default` | emerald-500 | emerald-400 |
| `--color-accent-active` | emerald-50 | emerald-950 |
| `--color-accent-subtle` | emerald-100 | emerald-700 |
| `--color-accent-border` | emerald-200 | emerald-800 |
| `--color-accent-text` | emerald-700 | emerald-300 |
| `--color-secondary-default` | violet-600 | violet-400 |
| `--color-secondary-subtle` | violet-100 | violet-800 |
| `--color-secondary-border` | violet-200 | violet-800 |
| `--color-secondary-text` | violet-700 | violet-300 |
| `--color-secondary-on` | white | violet-950 |
| `--color-input-default` | blue-500 | blue-400 |
| `--color-input-active` | blue-50 | blue-950 |
| `--color-input-subtle` | blue-100 | blue-700 |
| `--color-input-border` | blue-200 | blue-800 |
| `--color-input-text` | blue-700 | blue-300 |
| `--color-selection-blue` | blue-500 | blue-400 |
| `--color-selection-purple` | purple-500 | purple-400 |
| `--color-selection-emerald` | emerald-500 | emerald-400 |
| `--color-selection-blue-text` | blue-700 | blue-300 |
| `--color-selection-purple-text` | purple-700 | purple-300 |
| `--color-selection-emerald-text` | emerald-700 | emerald-300 |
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
