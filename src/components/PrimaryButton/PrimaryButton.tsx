import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@lib/cn';
import { Icon, type IconName } from '@primitives/Icon/Icon';
import { Text } from '@primitives/Text/Text';
import { buttonToIconSizeMap, textVariantMap, type ButtonSize } from '../Button/shared';

/** Props for `PrimaryButton`. Also accepts any standard `<button>` attribute. */
export interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `md` is the default. `sm` is for inline use. */
  size?: Extract<ButtonSize, 'sm' | 'md'>;
  /** Leading icon, by name. `customIcon` takes precedence when both are given. */
  icon?: IconName;
  /** Arbitrary icon content, sized to the label. Takes precedence over `icon`. */
  customIcon?: ReactNode;
  /** The action's label. */
  children: ReactNode;
}

const base =
  'inline-flex max-w-full cursor-pointer select-none items-center justify-center gap-sp-sm rounded-sm px-sp-md py-sp-sm ' +
  // Solid fill from the accent text step, which passes 4.5:1 against the surface colour in both
  // modes (white on the dark light-mode step, dark on the pale dark-mode step). The fill is not
  // `accent-default`: that step is about 2.5:1 against white, so it is too light to carry text.
  'bg-accent-text text-chrome-surface transition-opacity ' +
  'hover:opacity-90 active:opacity-80 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default ' +
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40';

/**
 * The one main action on a surface: a solid accent fill. It is not a selection state, so it never
 * shares the accent tint that `Button` uses for an active choice.
 */
export function PrimaryButton({ size = 'md', icon, customIcon, className, children, ...props }: PrimaryButtonProps) {
  const iconEl = customIcon ?? (icon ? <Icon name={icon} size={buttonToIconSizeMap[size]} /> : null);
  return (
    <button type="button" className={cn(base, className)} {...props}>
      {iconEl}
      <Text variant={textVariantMap[size]} as="span" className="truncate">
        {children}
      </Text>
    </button>
  );
}
