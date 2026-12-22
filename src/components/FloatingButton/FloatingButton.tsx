import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@lib/cn';
import { Icon, type IconName } from '@primitives/Icon/Icon';
import { Surface } from '@primitives/Surface/Surface';

/** Props for `FloatingButton`. Also accepts any standard `<button>` attribute. */
export interface FloatingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Leading icon, by name. `customIcon` takes precedence when both are given. */
  icon?: IconName;
  /** Arbitrary icon content, sized to the control. Takes precedence over `icon`. */
  customIcon?: ReactNode;
  /** The control's name. Required: the control shows no text. */
  'aria-label': string;
  /** Whether a toggle is on, such as a menu it opened. Sent as `aria-pressed`, and it fills the control with the accent. */
  pressed?: boolean;
}

const base =
  'flex size-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-pill transition-colors ' +
  'hover:bg-chrome-surface-hover active:bg-chrome-muted-hover ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default ' +
  'aria-pressed:border-accent-default aria-pressed:bg-accent-default aria-pressed:text-chrome-surface aria-pressed:hover:bg-accent-default ' +
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40';

/**
 * A round control that floats over content at the thumb, lifted by the surface's floating elevation.
 * It is a separate component from `Button`: its footprint is a circle, not a square, and it is meant
 * for content it sits on top of. Its pressed state is `aria-pressed`.
 */
export function FloatingButton({ icon, customIcon, pressed, className, children, ...props }: FloatingButtonProps) {
  return (
    <Surface
      as="button"
      type="button"
      palette="chrome"
      elevation="floating"
      border
      aria-pressed={pressed}
      className={cn(base, className)}
      {...props}
    >
      {customIcon ?? (icon ? <Icon name={icon} size="sm" /> : null)}
      {children}
    </Surface>
  );
}
