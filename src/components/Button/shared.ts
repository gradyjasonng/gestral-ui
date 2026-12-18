import type { TextVariant } from '@primitives/Text/Text';
import type { StackPadding } from '@primitives/Stack/Stack';
import type { SurfaceActivePalette, SurfaceOn } from '@primitives/Surface/Surface';

export type { SurfaceOn as ButtonSurface };

/**
 * Colour scheme for a button. `accent`, `input` and `secondary` apply only while `active`. `danger`
 * is for a destructive action: it shows its colour at rest too, so the button reads as destructive
 * before it is touched. Its hue is fixed, not derived from `--brand`.
 */
export type ButtonPalette = SurfaceActivePalette | 'danger';

/** The `Surface` palette a button hands down: `danger` is styled by `dangerClass`, so it borrows `accent`'s structure. */
export function surfacePalette(palette: ButtonPalette): SurfaceActivePalette {
  return palette === 'danger' ? 'accent' : palette;
}

/**
 * Classes for the `danger` palette, applied after `Surface`'s own so they win the merge. Idle: danger
 * text with a faint danger wash on hover. `active`: a solid danger fill. `active="secondary"`: the
 * muted nav fill, still with danger text. `hover` is `'group-hover'` when the hover target is a
 * parent group (`LabelledIconButton`).
 */
export function dangerClass(active: boolean | 'secondary', hover: 'hover' | 'group-hover' = 'hover'): string {
  if (active === 'secondary') return 'bg-chrome-active text-status-danger';
  if (active) return 'bg-status-danger text-status-danger-on';
  return hover === 'hover'
    ? 'text-status-danger hover:bg-status-danger/10 hover:text-status-danger'
    : 'text-status-danger group-hover:bg-status-danger/10 group-hover:text-status-danger';
}
export {
  paletteTextClass,
  activeFillClass,
  activeSecondaryClass,
  inactiveClass,
  inactiveMutedClass,
} from '@primitives/Surface/Surface';

/** Button size, `xs` to `xl`. It sets the text size, the padding and, unless `iconSize` overrides it, the icon size. */
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const buttonToIconSizeMap = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'md', xl: 'lg' } as const;

export const textVariantMap: Record<ButtonSize, TextVariant> = {
  xs: 'caption',
  sm: 'caption',
  md: 'bodySmall',
  lg: 'bodySmall',
  xl: 'bodySmall',
};

/** Symmetric padding around a standalone icon fill, scaled with `size`. */
export const iconPaddingMap: Record<ButtonSize, StackPadding> = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'md', xl: 'lg' };

const textButtonLineHeightMap: Record<ButtonSize, string> = {
  xs: 'var(--leading-caption)',
  sm: 'var(--leading-caption)',
  md: 'var(--leading-body-sm)',
  lg: 'var(--leading-body-sm)',
  xl: 'var(--leading-body-sm)',
};

/** Vertical padding applied to text buttons — fixed from `sm` up; `xs` is the compact exception. */
const textButtonPaddingVar = 'var(--spacing-sp-sm)';
const compactButtonPaddingVar = 'var(--spacing-sp-xs)';

/** Height of a text button at each size (line-height + padding), so `iconOnly` buttons can match it. */
export const buttonHeightMap: Record<ButtonSize, string> = {
  xs: `calc(${textButtonLineHeightMap.xs} + ${compactButtonPaddingVar} * 2)`,
  sm: `calc(${textButtonLineHeightMap.sm} + ${textButtonPaddingVar} * 2)`,
  md: `calc(${textButtonLineHeightMap.md} + ${textButtonPaddingVar} * 2)`,
  lg: `calc(${textButtonLineHeightMap.lg} + ${textButtonPaddingVar} * 2)`,
  xl: `calc(${textButtonLineHeightMap.xl} + ${textButtonPaddingVar} * 2)`,
};
