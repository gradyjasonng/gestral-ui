# Headless libraries for Gestral form controls

Researched 2026-12-17. Question: should Gestral build Field, FieldGroup, Checkbox, Radio/RadioGroup, Select, NumberField and DateField on a headless library instead of wrapping native elements?

Method: npm registry metadata (`registry.npmjs.org`, read 2026-12-17), the published tarballs unpacked into a scratch dir (nothing installed in the repo), official docs pages fetched 2026-12-17, and GitHub metadata via `gh api`. Anything not confirmed from those is marked "unverified". Docs pages were read through a summarising fetcher, so the exact wording of a claim is worth rechecking on the page before it goes into a user-facing doc.

## Gestral facts (from this repo's `package.json` and `vite.config.ts`)

- `peerDependencies` declares only `tailwindcss ^4.0.0`. **It does not declare `react` or `react-dom` as peers.** React is `external` in Rollup (`vite.config.ts` L118) and appears only in `devDependencies` (^19.2.7). This is already a latent gap and any headless dependency makes it matter more (see "Packaging").
- `dependencies` today: fontsource packages, `clsx`, `react-icons`, `tailwind-merge`.
- Bundle gets a `'use client';` banner (`vite.config.ts` L121).

## Summary table

| Library (latest, date) | Field / Fieldset | Checkbox | Radio group | Select | NumberField (scrub?) | Date field (segmented) | Stable? | RSC | Styling hooks | Deps / license |
|---|---|---|---|---|---|---|---|---|---|---|
| **Base UI** `@base-ui/react` 1.9.0, 2026-10-09 | Yes: `Field`, `Fieldset` | `Checkbox`, `CheckboxGroup` | `RadioGroup`, `Radio` | `Select` (custom popup) | `NumberField`, yes: `ScrubArea` + `ScrubAreaCursor` | **No** (a `DateField` PR was closed unmerged, Aug 2026) | 1.0 since 2025-12-11 | `'use client'` per component file | Unstyled, many `data-*` incl. `data-checked`, `data-invalid` | 5 deps (floating-ui, babel runtime, own utils); MIT; optional peer `date-fns` |
| **Radix** `radix-ui` 1.9.0, 2026-12-16 | `Form.Field` (but not composable with Checkbox/Select); no Fieldset | `Checkbox` | `RadioGroup` | `Select` | **None** | **None** | Primitives are 1.x; `Form` package is 0.3.4 | `'use client'` in dist | Unstyled, `data-state`, `data-disabled`, `data-placeholder` | 55 `@radix-ui/*` deps via umbrella; MIT |
| **React Aria Components** 1.23.0, 2026-12-02 | `TextField`/`Form`/`FieldError`/`Label`/`Text` per field; no standalone Fieldset (unverified) | `Checkbox`, `CheckboxGroup` | `RadioGroup`, `Radio` | `Select` (+ `ComboBox`) | `NumberField`; **no scrub** | **Yes**: `DateField`, `DateInput`, `DateSegment`, `TimeField` | 1.x stable | `client-only` import in some entries; no blanket `'use client'` | Unstyled, `data-*` + `className`/render props | 8 direct deps incl. `@internationalized/date`; Apache-2.0; 7.4 MB unpacked |
| **Ark UI** `@ark-ui/react` 5.40.3, 2026-12-10 | `Field`, `Fieldset` | `Checkbox` | `RadioGroup` | `Select` | `NumberInput`; yes: `Scrubber` | **Yes**: `DateInput` (since 5.36.0, 2026-04-10) | 5.x stable | `'use client'` in dist | Unstyled, `data-scope`/`data-part` + state attrs | 69 `@zag-js/*` deps + `@internationalized/date`; MIT |
| **Headless UI** `@headlessui/react` 2.2.10, 2026-04-07 | `Field`, `Fieldset`, `Label`, `Description`, `Legend` | `Checkbox` | `RadioGroup`, `Radio` | `Select` (native wrapper) and `Listbox` | **None** | **None** | 2.x stable | `'use client'` in dist | Unstyled, `data-*` for states | 5 deps; MIT; slow cadence |

No library covers every control Gestral listed. Closest: React Aria (everything except scrub) and Ark (everything including scrub, but with a younger DateInput and a heavy dependency graph).

---

## Base UI (`@base-ui/react`)

**Version and status.** 1.9.0 published 2026-10-09 ([npm registry](https://registry.npmjs.org/@base-ui%2Freact)). 1.0.0 was marked stable on 2025-12-11 and the minor releases since are monthly: 1.1 (Jan 15), 1.2 (Feb 12), 1.3 (Mar 12), 1.4 (Apr 13), 1.5 (May 19), 1.6 (Jun 18), 1.7 (Aug 4), 1.8 (Sep 4), 1.9 (Oct 9) ([releases page](https://base-ui.com/react/overview/releases)). The old name `@base-ui-components/react` is deprecated ("renamed to @base-ui/react"), last version `1.0.0-rc.0` ([npm](https://registry.npmjs.org/@base-ui-components%2Freact)). GitHub: 526 open issues, last push 2026-12-17 ([GitHub API](https://api.github.com/repos/mui/base-ui)). Maintainers: "From the creators of Radix, Floating UI, and Material UI" ([README](https://github.com/mui/base-ui#readme)); MUI says Base UI is where its foundational work is concentrating in 2026 ([MUI blog](https://mui.com/blog/2026-and-beyond/)). Exact funding arrangement: unverified.

**Coverage.** Export map in 1.9.0 includes `field`, `fieldset`, `checkbox`, `checkbox-group`, `radio`, `radio-group`, `select`, `number-field`, `input`, `form` ([package.json from the tarball](https://registry.npmjs.org/@base-ui%2Freact/1.9.0)).
- `Field` parts: Root, Label, Control, Description, Error, Item, Validity ([Field docs](https://base-ui.com/react/components/field)). Works with any Base UI control, not only `Field.Control`.
- `Fieldset.Root` renders a native `<fieldset>`, `Fieldset.Legend` renders a `<div>` that is associated automatically ([Fieldset docs](https://base-ui.com/react/components/fieldset)).
- `NumberField` parts: Root, ScrubArea, ScrubAreaCursor, Group, Decrement, Increment, Input ([NumberField docs](https://base-ui.com/react/components/number-field)). `value` is `number | null`; Arrow keys, Home, End step; Shift uses `largeStep` (default 10), Alt uses `smallStep` (default 0.1); `format` takes `Intl.NumberFormatOptions`; `locale` prop. `ScrubArea` supports horizontal/vertical and `pixelSensitivity`; the cursor uses Pointer Lock and is disabled in Safari. This matches Gestral's design brief almost exactly. Unit suffix: not a documented part, you would render it yourself or via `format` units (unverified).
- **Date field: not shipped.** The 1.9.0 export map has no date/time entry, and the docs releases page lists no date components ([releases](https://base-ui.com/react/overview/releases)). A PR titled "New `DateField`, `TimeField` and `DateTimeField` components" (#3666) was closed without merging, last updated 2026-08-19 ([PR](https://github.com/mui/base-ui/pull/3666)). Why it was closed and whether a successor exists: unverified. The 1.9.0 package does ship an `internals/temporal*` entry (date-fns/luxon adapters) and an optional `date-fns` peer, so groundwork exists, but nothing public.

**Accessibility.**
- Field: `validate(value, formValues)` (sync or async), `validationMode` of `onSubmit`/`onBlur`/`onChange`, `Field.Error match` against `ValidityState` keys or `true` ([Field docs](https://base-ui.com/react/components/field)). Built on native constraint validation, so error wording is entirely yours.
- Docs insist on accessible names: use `Field`/`Fieldset` or `<label>`/`aria-labelledby` ([Radio docs](https://base-ui.com/react/components/radio)). Select needs `Select.Label` or `aria-label`; trigger is a `<button>`; typeahead supported, filtering is not (use Combobox) ([Select docs](https://base-ui.com/react/components/select)).
- Named ARIA patterns and full keyboard tables: the Select and Radio pages do not name a pattern or give a keyboard table. For NumberField, `aria-roledescription` defaults to "Number field". Pattern conformance claims are therefore **unverified** from the docs.
- Native form integration: `name` + hidden input on Select, Radio group, NumberField, with `form` and `inputRef` props; `itemToStringValue` for object values ([Select docs](https://base-ui.com/react/components/select), [NumberField docs](https://base-ui.com/react/components/number-field)).

**React 19 / Next.js.** Peers `react ^17 || ^18 || ^19` ([npm](https://registry.npmjs.org/@base-ui%2Freact/1.9.0)). In the tarball, component files carry `'use client'` (e.g. `number-field/root/NumberFieldRoot.mjs`); the root `index.mjs` itself does not, so each component file is the client boundary. No RSC issues found, but the Quick Start page says nothing on Next.js ([quick start](https://base-ui.com/react/overview/quick-start)); treat as unverified beyond what the tarball shows.

**Styling.** "Base UI is unstyled" ([quick start](https://base-ui.com/react/overview/quick-start)). State attributes: `data-checked`/`data-unchecked`/`data-disabled`/`data-readonly`/`data-required` on Radio; `data-valid`/`data-invalid`/`data-dirty`/`data-touched`/`data-filled`/`data-focused` when inside `Field.Root`; `data-scrubbing` on NumberField; `data-open`/`data-closed`/`data-starting-style`/`data-ending-style` on popups. All are Tailwind v4 `data-[...]` variant targets. Portaled popups want `isolation: isolate` on the app root ([quick start](https://base-ui.com/react/overview/quick-start)); Gestral already has a `z-stack` utility to coordinate with. No required CSS, no runtime style injection found in the docs (unverified for the whole package).

**Packaging.** `sideEffects: false`, ships both CJS and ESM with per-component subpath exports (`@base-ui/react/number-field`, etc.) plus `.d.mts`/`.d.ts`, MIT. 5 direct dependencies, 10.4 MB unpacked (includes CJS, ESM, maps, types; not a bundle size) ([npm](https://registry.npmjs.org/@base-ui%2Freact/1.9.0)). Peers: react, react-dom required; `@types/react`, `date-fns` and `@date-fns/tz` optional.

---

## Radix UI (`radix-ui`, `@radix-ui/react-*`)

**Version and status.** Umbrella `radix-ui` 1.9.0 published 2026-12-16 ([npm](https://registry.npmjs.org/radix-ui)). Cadence is lumpy: 1.4.3 in Aug 2025, then nothing until 1.5.0 on 2026-06-06, then 1.6.x (Jun 15 to Jul 24), 1.7.0 (Oct 5), 1.8.x (Oct 12, Dec 4 to 7), 1.9.0 (Dec 16) ([npm](https://registry.npmjs.org/radix-ui)). The official releases page lists 2026 entries on Jun 6, Jun 30, Jul 6 and Jul 20 and shows no deprecation or maintenance-mode notice, no roadmap, and no mention of Base UI ([Radix releases](https://www.radix-ui.com/primitives/docs/overview/releases)). Repo is not archived, 206 open issues, last push 2026-12-16 ([GitHub API](https://api.github.com/repos/radix-ui/primitives)), description "Maintained by @workos". Secondary blogs claim Radix is in maintenance mode and shadcn/ui defaulted to Base UI; I found **no primary Radix/WorkOS announcement** of that, so treat "merger/deprecation" as unverified. (The shadcn changelog is a primary source for shadcn's default only.) The ~10-month gap in 2025-26 is real and is the main maintenance risk signal.

**Coverage.** `Checkbox` (1.4.5), `RadioGroup` (1.5.5), `Select` (2.5.0), `Label`, `Form` (**0.3.4**, i.e. still 0.x) ([tarball package.jsons](https://registry.npmjs.org/radix-ui/1.9.0)). Also `one-time-password-field` and `password-toggle-field`. **No NumberField, no date field, no Fieldset.**
- The `Form` docs state it cannot currently be composed with Radix's own Checkbox or Select; only native controls work through `Control asChild` ([Form docs](https://www.radix-ui.com/primitives/docs/components/form)). That defeats the "Field wired to any control" goal for Gestral.

**Accessibility.** Select follows the WAI-ARIA listbox pattern with the select-only combobox example as reference; documented keys: Space/Enter/Arrows/Esc ([Select docs](https://www.radix-ui.com/primitives/docs/components/select)). Select renders a visually hidden native `select` for form submit; the recomposition parts are `unstable_`. Form uses native Constraint Validation, `Message match`, moves focus to the first invalid control ([Form docs](https://www.radix-ui.com/primitives/docs/components/form)).

**React 19 / Next.js.** Peers include `^19.0`; 2026 releases fixed React 19.2 issues ([releases](https://www.radix-ui.com/primitives/docs/overview/releases)). `dist/index.mjs` starts with `"use client"` in Checkbox, Select, Form (checked in tarballs). 

**Styling.** Unstyled. `data-state` (open/closed, checked/unchecked), `data-disabled`, `data-placeholder`, `data-highlighted`, `data-side` ([Select docs](https://www.radix-ui.com/primitives/docs/components/select)). Radix uses `data-state="checked"`, not `data-checked`, so Tailwind selectors differ from Base UI's. No CSS required.

**Packaging.** Umbrella `radix-ui` is tree-shakeable per its docs ([intro](https://www.radix-ui.com/primitives/docs/overview/introduction)); 2026-07-20 release added per-primitive subpath imports such as `radix-ui/accordion` ([releases](https://www.radix-ui.com/primitives/docs/overview/releases)). `sideEffects: false`, MIT, 55 direct `@radix-ui/*` deps for the umbrella (individual packages pull far fewer). Peers react/react-dom `^16.8 .. ^19`.

---

## React Aria Components (`react-aria-components`)

**Version and status.** 1.23.0 published 2026-12-02 ([npm](https://registry.npmjs.org/react-aria-components)). Releases in the last 12 months: 1.14.0 (2025-12-16), 1.15 (Feb), 1.16 (Mar), 1.17 (Apr), 1.18 (May), 1.19 (Jun), 1.20 (Jul), 1.21 (Sep), 1.22 (Oct), 1.23 (Dec): roughly monthly ([npm](https://registry.npmjs.org/react-aria-components)). Maintained by Adobe; `adobe/react-spectrum` has 691 open issues (whole monorepo, so a poor a11y-specific trend signal) and daily pushes ([GitHub API](https://api.github.com/repos/adobe/react-spectrum)). Releases: [GitHub releases](https://github.com/adobe/react-spectrum/releases). Docs moved to `react-aria.adobe.com`.

**Coverage.** Tarball folders: `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Select`, `ComboBox`, `NumberField`, `DateField`, `TimeField`, `DatePicker`, `Calendar`, `TextField`, `TextArea`, `Form`, `FieldError`, `Label`, `Text`, `Group`, `Input` ([package tarball](https://registry.npmjs.org/react-aria-components/1.23.0)).
- Field wiring: each control composes its own `Label`, `Text slot="description"`, `FieldError`; there is no generic `Field` wrapper and no `Fieldset` component in the package (unverified whether `Group`/`CheckboxGroup` cover the legend case).
- `NumberField` ([docs](https://react-aria.adobe.com/NumberField)): `Label`, `Group`, `Input`, `Button slot="increment"/"decrement"`, `FieldError`. `value` is `number` (docs do not mention `null`; the type for "empty" is NaN in the underlying state, unverified). `minValue`/`maxValue`/`step`, `formatOptions`, `commitBehavior` snap/validate, `isWheelDisabled`. **No scrub/drag.** Keyboard keys are not listed on that page.
- `DateField` ([docs](https://react-aria.adobe.com/DateField)): `DateField` + `DateInput` + `DateSegment`; values are `@internationalized/date` objects (or `null`); `granularity`, `hourCycle`, `minValue`/`maxValue`, `isDateUnavailable`; `name` submits an ISO 8601 string. This is the only fully released segmented date field among the five besides Ark's.

**Accessibility.** The strongest a11y pedigree of the set (Adobe's `react-aria` hooks underlie it; Headless UI also depends on two `@react-aria/*` packages). Validation: `validationBehavior` `native` (default) or `aria`, `validate`, `isInvalid`, `FieldError` ([NumberField docs](https://react-aria.adobe.com/NumberField)). Per-component ARIA pattern and screen-reader notes were not on the fetched pages (unverified here); consult each page's "Accessibility" sections before citing.

**React 19 / Next.js.** Peers include `^19.0.0-rc.1`. The tarball has **no `'use client'`** in `NumberField`; some entries (e.g. `Dialog`, `CheckboxGroup`) do, and the package depends on `client-only` and imports it in places ([tarball](https://registry.npmjs.org/react-aria-components/1.23.0)). Net: importing it from a Server Component can throw, but inside Gestral's `'use client'` bundle it is fine. The Getting Started page does not discuss Next.js ([getting started](https://react-aria.adobe.com/getting-started)).

**Styling.** No default styles; default class `react-aria-<Component>` and state data attributes, plus `className` render props ([getting started](https://react-aria.adobe.com/getting-started)). Exact attribute names (`data-selected`, `data-invalid`, `data-focus-visible`, ...) are not listed on the pages I read: unverified. No runtime style injection found.

**Packaging.** `sideEffects: ["*.css"]`; per-component subpaths exist (`react-aria-components/NumberField`); ESM + CJS. Direct deps: `react-aria`, `react-stately`, `@internationalized/date`, `@internationalized/string`, `@react-types/shared`, `client-only`, `@swc/helpers`, `use-sync-external-store`. 7.4 MB unpacked (all components, with maps) ([npm](https://registry.npmjs.org/react-aria-components/1.23.0)). Apache-2.0. `@internationalized/date` 3.12.4 is itself 1.2 MB unpacked, tree-shakeable (`sideEffects:false`).

---

## Ark UI (`@ark-ui/react`, built on Zag.js)

**Version and status.** 5.40.3 published 2026-12-10; 24 stable releases between 2025-12-10 and 2026-12-10, roughly two per month ([npm](https://registry.npmjs.org/@ark-ui/react)). Chakra UI team; `chakra-ui/ark` has 6 open issues, `chakra-ui/zag` 5 (the issue trackers are small, so open counts are not a meaningful signal) ([ark](https://api.github.com/repos/chakra-ui/ark), [zag](https://api.github.com/repos/chakra-ui/zag)). Changelog: [ark-ui.com/docs/overview/changelog](https://ark-ui.com/docs/overview/changelog).

**Coverage.** Dist components include `field`, `fieldset`, `checkbox`, `radio-group`, `select`, `number-input`, `date-input`, `date-picker` ([tarball](https://registry.npmjs.org/@ark-ui/react/5.40.3)).
- `Field`: Root, Label, Input, Textarea, Select, HelperText, ErrorText, RequiredIndicator, Item; `Root` supplies `invalid`/`disabled`/`required`/`readOnly` to children and examples cover Select and Checkbox but not NumberInput ([Field docs](https://ark-ui.com/docs/components/field)). Error text is linked with `aria-describedby` since 5.39.3 ([changelog](https://ark-ui.com/docs/overview/changelog)).
- `NumberInput` ([docs](https://ark-ui.com/docs/components/number-input)): parts Root, Label, Scrubber, Control, Input, Increment/DecrementTrigger, ValueText. **Scrubber** drags with Pointer Lock (disabled in Safari). Arrow steps; Shift = `largeStep` (default 10x), Alt = `smallStep` (step/10) (the latter two added 5.38.0). Values are **strings**, not `number | null`; for a numeric form value you add your own hidden input reading `valueAsNumber`. Follows the spinbutton pattern.
- `DateInput` ([docs](https://ark-ui.com/docs/components/date-input)): Root, Control, Label, SegmentGroup, Segment, HiddenInput. Added in **5.36.0 on 2026-04-10**, with fixes still landing through 5.40.2 (Dec 2026) ([changelog](https://ark-ui.com/docs/overview/changelog)): young. Values are arrays (`DateValue[]`, supports range). The docs page does not name `@internationalized/date`, but the package depends on it directly and `@zag-js/date-utils` peers on it ([npm](https://registry.npmjs.org/@zag-js%2Fdate-utils/latest)). Docs say it follows the spinbutton pattern.

**Accessibility.** Number input: spinbutton. Date input: spinbutton per segment; segment labels follow `locale` (5.40.1). Select helper/error text is announced as of 5.40.0. Zag state machines drive everything. Per-component keyboard tables exist on the docs pages for some components; Date Input page does not document keyboard behaviour.

**React 19 / Next.js.** Peers `react >=18`. `dist` components begin with `"use client"` (checked in the tarball). Next.js notes on the pages read: not mentioned.

**Styling.** Unstyled; each part exposes `data-scope`, `data-part` plus state attributes: Number Input `data-disabled`, `data-focus`, `data-invalid`, `data-required`, `data-scrubbing`; Date Input segments `data-type`, `data-editable`, `data-placeholder-shown`. Note: Ark uses `data-focus` and `data-state` conventions that differ from Base UI.

**Packaging.** ESM with CJS, `sideEffects: false`, MIT. **69 direct dependencies** (one `@zag-js/*` package per component) plus `@internationalized/date`; 3.3 MB unpacked. Installing Ark installs all 69 even if only 6 are used, but only imported ones are bundled. Individual component entries exist in dist.

---

## Headless UI (`@headlessui/react`)

**Version and status.** 2.2.10 published 2026-04-07 ([npm](https://registry.npmjs.org/@headlessui%2Freact)). Releases in the last 12 months: 2.2.5 (2025-07-23) ... 2.2.9 (2025-09-25), then 2.2.10 (2026-04-07); a single release since Sep 2025. Last commit to the repo 2026-04-13; 133 open issues ([GitHub API](https://api.github.com/repos/tailwindlabs/headlessui), [releases](https://github.com/tailwindlabs/headlessui/releases)). A 2.0 alpha tag also exists. Maintained by Tailwind Labs. Slowest of the five.

**Coverage.** Tarball components: `field`, `fieldset`, `label`, `description`, `legend`, `input`, `textarea`, `checkbox`, `radio-group`, `select`, `listbox`, `combobox`, `switch` ([tarball](https://registry.npmjs.org/@headlessui%2Freact/2.2.10)). `Select` is a thin wrapper over the native `<select>` and `Field` links Label/Description via ids and `aria-describedby` ([Select docs](https://headlessui.com/react/select)). **No number field, no date field.**

**Accessibility.** Native-element wrappers inherit native semantics (a plus for forms). Listbox/Combobox keyboard and ARIA specifics: unverified here (not fetched).

**React 19 / Next.js.** Peers `^18 || ^19`; `'use client'` present in dist files (checked).

**Styling.** Unstyled and Tailwind-first: `data-focus`, `data-hover`, `data-active`, `data-invalid`, `data-disabled` ([Select docs](https://headlessui.com/react/select)).

**Packaging.** `sideEffects: false`, MIT, 5 deps (`@floating-ui/react`, `@react-aria/focus`, `@react-aria/interactions`, `@tanstack/react-virtual`, `use-sync-external-store`), 1.0 MB unpacked, ESM only (`type: module`).

---

## Dependency vs peer, and what it means for consumers

Gestral publishes a compiled library whose bundle externalises only `react`, `react-dom`, `react/jsx-runtime`. Options:

1. **Regular `dependencies` (recommended).** npm installs the headless package under Gestral. Consumers do nothing and the library's Vite build keeps it external (add it to `rollupOptions.external`) so it is not duplicated or inlined. Cost: a second copy if the consumer also uses the same package at a different version, and version bumps ship through Gestral releases. Good fit for Base UI (5 deps, `sideEffects: false`) and React Aria (use subpath imports).
2. **`peerDependencies`.** Only worth it if Gestral components must share context/identity with the consumer's own copy (for example the consumer mixes Gestral `Select` with its own Base UI popovers and needs a shared `DirectionProvider`/`I18nProvider`). It forces every consumer to install and match versions. The current peer list is `tailwindcss` alone, so this would be a visible policy change.
3. **Bundle it in (no).** Defeats the point of external dependencies and blocks bug fixes by consumers.

**Separate fix needed regardless:** add `react` and `react-dom` to `peerDependencies` (currently missing; React is only a devDependency). Every headless library above assumes a single React instance, and Gestral already externalises React.

Base UI and Radix ship per-component entries, so import `@base-ui/react/number-field` rather than the barrel. React Aria also has per-component subpaths. Ark's single entry is tree-shaken but installs 69 packages.

---

## Fit for Gestral

### Ranking

1. **Base UI as the primary dependency.** It is the only library that covers Field, Fieldset, Checkbox, RadioGroup, Select and a NumberField with scrub area in one 1.x-stable package with 5 dependencies, `data-*` state hooks, hidden-input form integration, `Field` that wraps any of its controls, and monthly releases. NumberField's `value: number | null`, Shift x10 and `ScrubArea` map directly to the spec. Weakness: **no DateField** and a sparse docs section on ARIA patterns (unverified conformance claims).
2. **React Aria Components for the date field (only), or as the full alternative.** The `DateField` is the only stable segmented date input. Using it for everything is also defensible (strongest a11y reputation, native-form behaviour) but you lose scrub, `number | null`, and a generic `Field`. Cost of pulling it in just for dates: `react-aria-components` + `@internationalized/date` + `react-aria`/`react-stately` (about 7 MB unpacked, tree-shaken in bundles), and a second state/context model.
3. **Ark UI** is the only one with both scrub and a segmented date field, but DateInput landed in April 2026 and is still receiving fixes, values are strings, and it brings 69 deps. Prefer only if one-library coverage outweighs maturity concerns.
4. **Radix.** Mature Checkbox/RadioGroup/Select but no NumberField, no DateField, no Fieldset, and `Form` is 0.x and cannot wrap its own Checkbox/Select. Not a fit for the Field requirement. Maintenance resumed in mid-2026 after a gap.
5. **Headless UI.** Pleasant Tailwind integration and native-based `Select`, but no NumberField or DateField and the slowest cadence.

### Mixing and its cost

A realistic mix is Base UI for everything plus either (a) React Aria `DateField` or (b) a small in-house segmented date field built on native `<input type="date">` first. The cost of mixing:
- Two label/description/error wiring systems. React Aria's `DateField` wants its own `Label`/`Text`/`FieldError` and will not read Base UI's `Field.Root` context (unverified, but their contexts are separate packages). You would wrap it and bridge `invalid`/`disabled` by hand.
- Different state attribute names (`data-invalid` is common to both; `data-focused` in Base UI vs `data-focus-within`/`data-focus-visible` in React Aria is unverified), so the Tailwind variants in `DESIGN.md` need a mapping layer.
- Two dependency trees, two release cadences, and `@internationalized/date` as an object model that leaks into the public API of DateField (values become `CalendarDate`, not strings or `Date`).

Recommendation: start with Base UI for all controls except DateField. Ship DateField as a thin wrapper around native `<input type="date">` first (no dependency), and revisit React Aria `DateField` or a Base UI release when the date need is real. Revisit if Base UI revives its `DateField` PR.

### What Gestral still has to write itself

- **Error wording and i18n.** Base UI and React Aria expose native validity keys; the actual messages, tone, and when they appear are yours. Radix Form is the same.
- **NumberField extras.** Unit suffix, label-as-scrub-handle (Base UI's `ScrubArea` wraps arbitrary content so you can make the label the handle; the Safari Pointer Lock caveat means scrub does not work there, so keep the stepper buttons), design-tool-style compact layout, `null` semantics when cleared, and the Shift x10 default (Base UI already uses 10 for `largeStep`).
- **Visuals via Tailwind and semantic tokens.** Every library is unstyled; Gestral writes all class mapping (`data-[checked]:`, `data-[invalid]:`, etc.), focus rings, and popup elevation.
- **Field/FieldGroup facade.** Decide whether Gestral's `Field` re-exports Base UI's `Field.Root` or wraps it; same for `FieldGroup` over `Fieldset`. A wrapper keeps the public API stable if Base UI changes.
- **DateField** unless a library is adopted, including calendar/locale decisions.
- **Storybook and tests.** A11y tests for the composed result, since conformance claims are unverified.

### Risks

- Base UI is young (1.0 in Dec 2025, monthly minors); its docs name no ARIA patterns for several controls. Pin a range (`^1.9`) and read its releases for breaking behaviour, especially in `Field`/`NumberField`.
- No release of `@base-ui/react` ships a date field; anything on that is a roadmap guess.
- Optional peers: `date-fns`, `@date-fns/tz`. Not needed unless temporal components arrive.
- Radix/Base UI "merger": no primary announcement found. Same team lineage but separate packages and different APIs (`render` vs `asChild`, `data-checked` vs `data-state`).
- Headless libraries add runtime weight to a library that today ships mostly CSS and thin wrappers; measure the bundle after the first component (not done here; sizes above are unpacked tarball sizes, not minified bundle sizes).
- The missing `react`/`react-dom` peers in `package.json` should be fixed before any headless library goes in.
- RSC: all five can sit under Gestral's `'use client'` banner. Consumers importing individual Gestral subpaths in Server Components is unchanged by this choice, except React Aria entries that import `client-only`.

### Sources index (all read 2026-12-17)

npm registry for each package named above; GitHub API repo metadata; Base UI docs (releases, field, fieldset, number-field, select, radio, quick-start); Radix docs (introduction, form, select, releases); React Aria docs (NumberField, DateField, getting-started); Ark UI docs (number-input, date-input, field, changelog); Headless UI docs (select); MUI blog "2026 and beyond"; mui/base-ui PR #3666.
