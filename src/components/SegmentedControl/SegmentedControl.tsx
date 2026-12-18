import { useRef, useState } from 'react';
import { cn } from '@lib/cn';
import { type IconName, Stack } from '@primitives';
import { Button, type ButtonSize, type ButtonPalette } from '@components/Button/Button';

/** The colour scheme of a `SegmentedControl`'s selected option, the same values as `Button`'s `palette`. */
export type SegmentedControlPalette = ButtonPalette;

/** One option of a `SegmentedControl`. */
export interface SegmentedControlOption {
  label: string;
  value: string;
  icon?: IconName;
}

/** Props for `SegmentedControl`. */
export interface SegmentedControlProps {
  /** The options, in order. */
  options: SegmentedControlOption[];
  /** Controlled selection. Omit to let SegmentedControl manage its own state. */
  value?: string;
  /** Initial selection when uncontrolled. */
  defaultValue?: string;
  /** Called with the chosen option's `value`, not an event. */
  onChange?: (value: string) => void;
  /** Color scheme applied to the selected option. Defaults to `input`, the standard palette for form/interactive controls. */
  palette?: SegmentedControlPalette;
  /** Size of the options, `xs` to `xl`. */
  size?: ButtonSize;
  /** Rendered as `data-name`, letting non-React listeners scope a `gui-change` CustomEvent to this instance. */
  name?: string;
  /** Renders each option as an icon-only button — the label becomes the accessible name (`aria-label`/`title`) instead of visible text. Every option must have an `icon` when this is set. */
  iconOnly?: boolean;
  className?: string;
}

/** A row of mutually-exclusive `Button` options, e.g. for filters or a form control's palette. Selection is controlled via `value`/`onChange` or managed internally when omitted. */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  palette = 'input',
  size = 'md',
  name,
  iconOnly = false,
  className,
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = value ?? internalValue;

  function select(next: string) {
    if (value === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
    rootRef.current?.dispatchEvent(
      new CustomEvent('gui-change', { detail: { value: next, name }, bubbles: true }),
    );
  }

  return (
    <div
      ref={rootRef}
      data-segmented-control
      data-name={name}
      className={cn('inline-flex rounded-lg bg-chrome-muted', size === 'xs' ? 'p-0.5' : 'p-1', className)}
    >
      <Stack direction="row" gap={size === 'xs' ? 'xs' : 'sm'} className="flex-wrap">
        {options.map((option) => (
          <Button
            key={option.value}
            variant={iconOnly ? 'iconOnly' : undefined}
            size={size}
            active={current === option.value}
            aria-pressed={current === option.value}
            palette={palette}
            surface="muted"
            icon={option.icon}
            className="justify-center"
            onClick={() => select(option.value)}
            aria-label={iconOnly ? option.label : undefined}
            title={iconOnly ? option.label : undefined}
          >
            {iconOnly ? undefined : option.label}
          </Button>
        ))}
      </Stack>
    </div>
  );
}
