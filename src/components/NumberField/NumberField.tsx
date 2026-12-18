import type { ReactNode } from 'react';
import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import { Icon } from '@primitives';
import { cn } from '@lib/cn';

/** Props for `NumberField`. */
export interface NumberFieldProps {
  /** Controlled value. `null` is an empty field. Pair with `onValueChange`. */
  value?: number | null;
  /** Initial value for an uncontrolled field. */
  defaultValue?: number;
  /** Called with the new number, or `null` when the field is cleared. */
  onValueChange?: (value: number | null) => void;
  /** Smallest allowed value. */
  min?: number;
  /** Largest allowed value. */
  max?: number;
  /** How far an Arrow key or a stepper button moves the value. Defaults to 1. */
  step?: number;
  /** Hold Shift for this step. Defaults to 10. */
  largeStep?: number;
  /** Hold Alt for this step. Defaults to 0.1. */
  smallStep?: number;
  /** A unit shown after the number, such as `px` or `%`. It is part of the display only, never of the value. */
  unit?: string;
  /**
   * A short label at the start of the field, such as `W` or `X`, that scrubs the value when
   * dragged sideways, as in a design tool's inspector. It is decoration: the name of the field
   * still comes from `Field` or `aria-label`, and the keyboard and stepper buttons do the same.
   * Dragging does not work in Safari, so the steppers stay.
   */
  scrubLabel?: ReactNode;
  /** Formats the number, for example `{ style: 'percent' }` or `{ maximumFractionDigits: 2 }`. */
  format?: Intl.NumberFormatOptions;
  /** Dims the field and stops it being edited or stepped. */
  disabled?: boolean;
  /** Shows the value but does not let the reader change it. */
  readOnly?: boolean;
  /** Marks the field as required in a submitted form. */
  required?: boolean;
  /** Names the field in a submitted form. */
  name?: string;
  /** Names the field when it is used outside a `Field`. */
  'aria-label'?: string;
  className?: string;
}

/**
 * A number input with Arrow-key stepping (Shift for a large step, Alt for a small one), stepper
 * buttons, an optional unit, and an optional scrub label. The value is a real `number`, or `null`
 * when empty, never a string.
 */
export function NumberField({
  onValueChange,
  unit,
  scrubLabel,
  disabled,
  className,
  'aria-label': ariaLabel,
  ...rest
}: NumberFieldProps) {
  return (
    <BaseNumberField.Root
      {...rest}
      disabled={disabled}
      onValueChange={onValueChange ? (value) => onValueChange(value) : undefined}
      className={cn('w-full', className)}
    >
      <BaseNumberField.Group
        className={cn(
          'flex w-full min-w-0 items-stretch overflow-hidden rounded-sm border border-chrome-border bg-chrome-surface',
          'focus-within:border-chrome-text-secondary data-invalid:border-status-danger',
          'data-disabled:cursor-not-allowed data-disabled:opacity-40',
        )}
      >
        {scrubLabel != null && (
          <BaseNumberField.ScrubArea
            aria-hidden
            className="flex cursor-ew-resize select-none items-center border-r border-chrome-border px-sp-sm font-ui text-caption text-chrome-text-secondary"
          >
            {scrubLabel}
            <BaseNumberField.ScrubAreaCursor className="drop-shadow-sm">
              <svg width="26" height="14" viewBox="0 0 24 14" fill="currentColor" aria-hidden className="text-chrome-text-primary">
                <path d="M19.5 5.5V1L24 7l-4.5 6V8.5h-15V13L0 7l4.5-6v4.5z" />
              </svg>
            </BaseNumberField.ScrubAreaCursor>
          </BaseNumberField.ScrubArea>
        )}
        <BaseNumberField.Input
          aria-label={ariaLabel}
          className="min-w-0 flex-1 bg-transparent px-sp-sm py-sp-xs font-ui text-caption text-chrome-text-primary tabular-nums outline-none placeholder:text-chrome-text-muted"
        />
        {unit != null && (
          <span aria-hidden className="flex items-center pr-sp-sm font-ui text-caption text-chrome-text-secondary">
            {unit}
          </span>
        )}
        <BaseNumberField.Decrement
          aria-label="Decrease"
          className="flex items-center border-l border-chrome-border px-sp-sm text-chrome-text-secondary hover:bg-chrome-surface-hover disabled:cursor-not-allowed"
        >
          <Icon name="minus" size="xs" />
        </BaseNumberField.Decrement>
        <BaseNumberField.Increment
          aria-label="Increase"
          className="flex items-center border-l border-chrome-border px-sp-sm text-chrome-text-secondary hover:bg-chrome-surface-hover disabled:cursor-not-allowed"
        >
          <Icon name="plus" size="xs" />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
