import { type ButtonHTMLAttributes, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@lib/cn';
import { useLinkTag } from '@lib/linkComponent';
import { Text } from '@primitives/Text/Text';
import { Icon, type IconName } from '@primitives/Icon/Icon';
import { Surface } from '@primitives/Surface/Surface';
import {
  type ButtonSize,
  type ButtonPalette,
  surfacePalette,
  dangerClass,
  type ButtonSurface,
  buttonToIconSizeMap,
  textVariantMap,
  buttonHeightMap,
} from './shared';

export type { ButtonSize, ButtonPalette, ButtonSurface } from './shared';
/** Layout of a `Button`: `horizontal` (icon beside the label), `vertical` (icon above it) or `iconOnly` (a square icon with no visible label, which needs an `aria-label`). */
export type ButtonVariant = 'horizontal' | 'vertical' | 'iconOnly';

/** Props for `Button`. Also accepts any standard `<button>` attribute. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Layout. Defaults to `horizontal`. */
  variant?: ButtonVariant;
  /** Controls padding and text size */
  size?: ButtonSize;
  /** Controls icon container size. Defaults to `size`. */
  iconSize?: ButtonSize;
  /** Forwarded to the nested `Surface`'s `active` prop. */
  active?: boolean | 'secondary';
  /** Color scheme applied when `active`. Defaults to `'accent'`. `'danger'` is for a destructive action and shows its colour at rest as well. */
  palette?: ButtonPalette;
  /** Background the button is rendered on, e.g. `'muted'` for a `chrome-muted` well. Defaults to `'default'`. Forwarded to the nested `Surface`'s `on` prop. */
  surface?: ButtonSurface;
  /** Renders as <a> when provided */
  href?: string;
  /** Leading icon, by name. `customIcon` takes precedence when both are given. */
  icon?: IconName;
  /** Arbitrary icon content (e.g. a site-specific SVG) sized to match `icon`. Takes precedence over `icon` when both are given. */
  customIcon?: ReactNode;
  /** Which side of the label the icon renders on. Ignored by `iconOnly`. Defaults to `'before'`. */
  iconPosition?: 'before' | 'after';
  /**
   * When `false`, renders as a plain, non-interactive `<span>` — no
   * link/button semantics, not focusable, no pointer cursor — while keeping
   * the full visual treatment (fill, weight, sizing). For the current page
   * in a nav list, where the row should read as "you are here" rather than
   * a link. Intended for the text variants (`horizontal`/`vertical`).
   * Defaults to `true`.
   */
  interactive?: boolean;
}

const base = 'rounded-sm select-none flex';
const interactiveCursor = 'cursor-pointer';

/** Renders `customIcon` (sized to match `icon`'s box) when given, falling back to the named `icon`. */
function renderIcon(icon: IconName | undefined, customIcon: ReactNode | undefined, size: ButtonSize) {
  if (customIcon != null) {
    const sizeVar = `var(--icon-size-${buttonToIconSizeMap[size]})`;
    return (
      <span className="shrink-0 inline-flex items-center justify-center" style={{ width: sizeVar, height: sizeVar }}>
        {customIcon}
      </span>
    );
  }
  return icon ? <Icon name={icon} size={buttonToIconSizeMap[size]} /> : null;
}

export interface IconFillProps extends HTMLAttributes<HTMLDivElement> {
  icon?: IconName;
  /** Arbitrary icon content (e.g. a site-specific SVG) sized to match `icon`. Takes precedence over `icon` when both are given. */
  customIcon?: ReactNode;
  size?: ButtonSize;
  /** Controls icon size. Defaults to `size`. */
  iconSize?: ButtonSize;
  /** Forwarded to the nested `Surface`'s `active` prop. */
  active?: boolean | 'secondary';
  /** Color scheme applied when `active`. Defaults to `'accent'`. `'danger'` is for a destructive action and shows its colour at rest as well. */
  palette?: ButtonPalette;
  /** Background the icon fill is rendered on. Defaults to `'default'`. Forwarded to the nested `Surface`'s `on` prop. */
  surface?: ButtonSurface;
  style?: CSSProperties;
}

/**
 * The square icon fill used by `Button`'s `iconOnly` variant. Renders as a
 * plain, non-interactive `<div>` so it can also be nested inside another
 * interactive element (e.g. `LabelledIconButton`) without producing invalid
 * nested buttons/anchors.
 */
export function IconFill({ icon, customIcon, size = 'md', iconSize, active = false, palette = 'accent', surface = 'default', className, style, ...props }: IconFillProps) {
  const effectiveIconSize = iconSize ?? size;
  const iconEl = renderIcon(icon, customIcon, effectiveIconSize);

  return (
    <Surface
      palette={surfacePalette(palette)}
      active={active}
      on={surface}
      border={false}
      // `xs` is compact: wider than it is tall, so it stays easy to hit.
      className={cn(base, interactiveCursor, 'items-center justify-center', size === 'xs' ? 'px-sp-sm' : 'aspect-square', palette === 'danger' && dangerClass(active), className)}
      style={{ height: buttonHeightMap[size], ...style }}
      {...props}
    >
      {iconEl}
    </Surface>
  );
}

/** Applied whenever `disabled` is true, on top of any active/palette/surface styling — dims the button and blocks interaction regardless of those other states. */
const disabledClass = 'opacity-40 pointer-events-none cursor-not-allowed';

/**
 * The system's basic action. It renders a `<button>`, or an `<a>` when `href` is set (through the
 * provider's `linkComponent` for internal links), or a plain `<span>` when `interactive` is false.
 * Colour appears only while `active` (selected), except `palette="danger"`, which shows at rest so
 * a destructive action reads as one. `variant="iconOnly"` has no visible label, so give it an
 * `aria-label`. Accepts any standard `<button>` attribute.
 */
export function Button({
  variant = 'horizontal',
  size = 'md',
  iconSize,
  active = false,
  palette = 'accent',
  surface = 'default',
  href,
  icon,
  customIcon,
  iconPosition = 'before',
  interactive = true,
  className,
  style,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const linkTag = useLinkTag(href, (props as { target?: string }).target);
  const Tag = (interactive ? (href ? linkTag : 'button') : 'span') as ElementType;
  const tagProps = interactive ? { href, disabled } : {};
  const effectiveIconSize = iconSize ?? size;
  const iconEl = renderIcon(icon, customIcon, effectiveIconSize);
  const textVariant = textVariantMap[size];

  /* ── iconOnly: the height of the button is still fixed to what it would if it had text ── */
  if (variant === 'iconOnly') {
    return (
      <Tag {...tagProps} {...props}>
        <IconFill icon={icon} customIcon={customIcon} size={size} iconSize={iconSize} active={active} palette={palette} surface={surface} className={cn(className, disabled && disabledClass)} style={style} />
      </Tag>
    );
  }

  const isVertical = variant === 'vertical';

  return (
    <Tag {...tagProps} {...props}>
      <Surface
        palette={surfacePalette(palette)}
        active={active}
        on={surface}
        border={false}
        className={cn(
          base,
          interactive && interactiveCursor,
          palette === 'danger' && dangerClass(active),
          'w-full items-center',
          size === 'xs' ? 'gap-sp-xs p-sp-xs' : 'gap-sp-sm p-sp-sm',
          isVertical ? 'flex-col' : 'flex-row',
          disabled && disabledClass,
          className,
        )}
        style={style}
      >
        {iconPosition === 'before' && iconEl}
        {children != null && (
          <Text variant={textVariant} as="span" className={cn(!isVertical && 'flex-1 truncate', active === 'secondary' && 'font-semibold')}>
            {children}
          </Text>
        )}
        {iconPosition === 'after' && iconEl}
      </Surface>
    </Tag>
  );
}
