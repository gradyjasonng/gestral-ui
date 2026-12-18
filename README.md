# Gestral UI

A React and Tailwind v4 component library that borrows its visual language from design tools: artboards, layers, connectors and comments.

[Storybook](https://main--6a58691b5cdafff733026425.chromatic.com) · [Source](https://github.com/gradyjasonng/gestral-ui) · [npm](https://www.npmjs.com/package/@gradyjasonng/gestral-ui)

## Install

```bash
pnpm add @gradyjasonng/gestral-ui tailwindcss
```

You need React 19 (a peer dependency) and Tailwind CSS v4. In your global CSS:

```css
@import 'tailwindcss';
@import '@gradyjasonng/gestral-ui/tailwind';
```

That one import brings in the styles and theme, and tells your Tailwind build to scan the library's components.

## Use

```tsx check
import { Artboard, Text } from '@gradyjasonng/gestral-ui';

export function Figure() {
  return (
    <Artboard label="figure-1" tone="accent">
      <Text variant="body">Anything can sit in a frame.</Text>
    </Artboard>
  );
}
```

## Learn more

- [Quick start](https://main--6a58691b5cdafff733026425.chromatic.com/?path=/docs/quick-start--docs): install, styles, your brand colour, a form, and routing links through your router.
- [Theming guide](https://main--6a58691b5cdafff733026425.chromatic.com/?path=/docs/theming-guide--docs): set one brand colour and the palette follows.
- [Migration guide](https://main--6a58691b5cdafff733026425.chromatic.com/?path=/docs/migration-guide--docs): moving from 0.16.
- [About](https://main--6a58691b5cdafff733026425.chromatic.com/?path=/docs/about--docs): why this exists and how it is built.
- [`DESIGN.md`](https://github.com/gradyjasonng/gestral-ui/blob/main/DESIGN.md) and [`CLAUDE.md`](https://github.com/gradyjasonng/gestral-ui/blob/main/CLAUDE.md): the design rules, for people and agents.
