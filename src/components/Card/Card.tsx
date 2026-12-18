import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@lib/cn';
import { useLinkTag } from '@lib/linkComponent';
import { Surface, type SurfaceElevation, type SurfacePalette } from '@primitives/Surface/Surface';

/** Shadow depth. `flat` sits on the page (border only); `raised` and `floating` add progressively deeper shadows for cards that sit above other content (e.g. a menu or a dragged item). */
export type CardElevation = SurfaceElevation;

/** Token set for the border/background. `chrome` (default) is app UI; `editorial` is long-form article content (matches `Prose`/`Artboard` editorial theming). */
export type CardSurface = Extract<SurfacePalette, 'chrome' | 'editorial'>;

type CardOwnProps = {
  /** Shadow depth. Defaults to `flat`. */
  elevation?: CardElevation;
  /** Which token set the card uses. Defaults to `chrome`. */
  surface?: CardSurface;
  children?: ReactNode;
  className?: string;
  /** Root element tag when neither `href` nor `onClick` is set (e.g. `as="li"` for a Card that's an item in a `Stack as="ul"`). Ignored for the interactive `href`/`onClick` forms, which always render `a`/`button`. */
  as?: ElementType;
};

/** Props for `Card`. A card is a link (`href`), a button (`onClick`) or neither, and setting both is a type error. */
export type CardProps = CardOwnProps &
  (
    | ({
        /** Makes the card a link to this address. Also accepts any standard `<a>` attribute. */
        href: string;
        onClick?: never;
      } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>)
    | ({
        href?: undefined;
        /** Makes the card a button that calls this on click. Also accepts any standard `<button>` attribute. */
        onClick: NonNullable<ButtonHTMLAttributes<HTMLButtonElement>['onClick']>;
      } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'className' | 'children'>)
    | ({ href?: undefined; onClick?: undefined } & Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>)
  );

/**
 * The generic bordered surface other card-shaped components (e.g.
 * `PreviewCard`) build on: a `chrome-border`/`chrome-surface` box with an
 * `elevation` shadow.
 *
 * Interactivity is inferred rather than an explicit prop — the same
 * `href`-or-`onClick` pattern `Button` uses — so it can't drift out of sync
 * with whether the card is actually clickable: passing `href` renders an
 * `<a>`, `onClick` a `<button>`, and neither a plain `<div>`. Only the
 * interactive forms get the `selection-input` hover border and pointer
 * cursor; a plain `<div>` Card is presentational only and shouldn't imply
 * it's clickable. A non-interactive Card can still override its tag via
 * `as` (e.g. `as="li"` for a Card that's an item in a `Stack as="ul"`).
 */
export function Card({ elevation = 'flat', surface = 'chrome', as = 'div', children, className, ...rest }: CardProps) {
  const linkTag = useLinkTag('href' in rest ? rest.href : undefined, 'target' in rest ? rest.target : undefined);
  const interactive = 'href' in rest && rest.href != null ? true : 'onClick' in rest && rest.onClick != null;
  const Tag = ('href' in rest && rest.href != null ? linkTag : 'onClick' in rest && rest.onClick != null ? 'button' : as) as ElementType;

  return (
    <Surface
      as={Tag}
      data-card=""
      palette={surface}
      elevation={elevation}
      className={cn(
        'rounded-lg outline-2 -outline-offset-1 outline-transparent',
        interactive && 'cursor-pointer hover:outline-selection-input focus:outline-selection-input',
        className,
      )}
      {...rest}
    >
      {children}
    </Surface>
  );
}
