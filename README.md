# Gestral UI

A React and Tailwind v4 component library that borrows its visual language from design tools: artboards, layers, connectors and comments.

It is also an argument. AI-built interfaces don't have to look the same, if the foundation they start from carries taste and opinions that the agent can read.

[Storybook](https://main--6a58691b5cdafff733026425.chromatic.com) · [Source](https://github.com/gradyjasonng/gestral-ui) · [npm](https://www.npmjs.com/package/@gradyjasonng/gestral-ui)

## For Humans

Gestral is intentionally built with heavy use of AI, for reasons I'll cover below. This is the part meant for human readers.

### Why this exists

There's this prevailing notion that all AI interfaces look the same, especially because models are trained on what already exists, and major UI libraries like shadcn have made huge steps in adapting their code for agents. Adding on the ease and sheer volume of vibe-coded projects, the dominant visual and interaction language has become rather homogenous.

Gestral UI started as an exercise to prove that it doesn't have to look the same even if we're using AI. All one needs is the right foundation, and the right expertise, taste and opinions to start from. AI should be like any other tool for design engineering - *not* the design engineer.

### Why it looks like that

Gestral takes inspiration from Figma in visuals and interaction. As a UX designer, it's a nice homage to the things I work with, and this is mostly for my personal projects, so it felt fitting. It takes a design language mostly used for interactivity and puts it into a more passive, presentational one. That's a bit of a UX challenge, but mostly I just think it's cool.

### Who did what

What I do in here mostly concerns taste. What I hand to Claude Code is mostly building the architecture and the components, and writing documentation both it and I can refer back to.

With that, anything remotely opinionated is always run by me. Even when I hand off new components to Claude, a rule tells it to check back in with me whenever a design opinion needs to change, or should change, as a result of the build.

I'm still a front-end developer at my core, so I can read the code, justify the architecture decisions, and be a smoke test for what the AI generates.

### Where agents go wrong

Sometimes a component gets hand-rolled despite Claude's best efforts, or a bunch of cruft gets built up from iterations and design pivots, which detracts from what a design system should be: clear opinions and uncomplicated usage. So part of my work here is also refining the workflows I use to build, maintain, and use this library, adding checks and writing skills so I don't have to repeat the same criticism to Claude every time I design something new.

### Why "Gestral?"

I was *really* into *Clair Obscur: Expedition 33* when I first started this project, so I just picked the first cute name that popped into my head. It's also a pun on the word "gestural", which serendipitously is also a little nod to my background in UX and HCI. 

## For developers (and agents)

### Install

```bash
pnpm add @gradyjasonng/gestral-ui tailwindcss
```

You need React 19 (a peer dependency) and Tailwind CSS v4. The [quick start](https://main--6a58691b5cdafff733026425.chromatic.com/?path=/docs/quick-start--docs) walks through the rest.

In your global CSS:

```css
@import 'tailwindcss';
@import '@gradyjasonng/gestral-ui/tailwind';
```

That one import brings in the styles and theme, and tells your Tailwind build to scan the library's components. The library deliberately doesn't ship stock Tailwind utilities, so that its CSS can't override your responsive variants.

### Use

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

Dark mode follows the system preference. There is no manual toggle.

## For agents

The design opinions live where an agent will read them:

- [`CLAUDE.md`](https://github.com/gradyjasonng/gestral-ui/blob/main/CLAUDE.md) holds the rules: check in before non-obvious design decisions, and never guess a prop.
- [`DESIGN.md`](https://github.com/gradyjasonng/gestral-ui/blob/main/DESIGN.md) holds the visual language. Its rules come in three tiers: laws, defaults and suggestions. A generated digest ships in the package, so a consuming project can include it instead of copying the rules: `@node_modules/@gradyjasonng/gestral-ui/dist/rules.md`.
- Typed, commented props are the component documentation.
- Storybook's MCP addon serves that documentation to the agent. Run `pnpm storybook` and connect to `http://localhost:6006/mcp` (already set in `.mcp.json`).

## Working on the library

```bash
pnpm install
pnpm dev                 # library watch build and Storybook
pnpm exec vitest run     # unit and story tests, including accessibility checks
pnpm build
```

The code is the source of truth. Tokens are authored in `src/styles/tokens.css` and `src/lib/*Scale.ts`, and exported to Figma with `pnpm tokens:export`.
