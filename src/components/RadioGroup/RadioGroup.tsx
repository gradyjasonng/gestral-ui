import type { ReactNode } from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { cn } from '@lib/cn';
import { choiceBoxStates } from '@lib/choiceBox';

/** Props for `RadioGroup`. */
export interface RadioGroupProps<Value = string> {
  /** Controlled value. Pair with `onValueChange`. */
  value?: Value;
  /** Initial value for an uncontrolled group. */
  defaultValue?: Value;
  /** Called with the chosen value, not an event. */
  onValueChange?: (value: Value) => void;
  /** Dims every radio in the group and stops them being chosen. */
  disabled?: boolean;
  /** Shows the chosen value but does not let the reader change it. */
  readOnly?: boolean;
  /** Marks the group as required in a submitted form. */
  required?: boolean;
  /** Names the field in a submitted form. */
  name?: string;
  /** `Radio`s. Name the group by putting it in a `FieldGroup`, or give it an `aria-label`. */
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
}

/**
 * A group of radio buttons where one value is chosen. Arrow keys move between the radios.
 * Put it in a `FieldGroup` to give it a legend, a description and an error.
 */
export function RadioGroup<Value = string>({ onValueChange, className, ...rest }: RadioGroupProps<Value>) {
  return (
    <BaseRadioGroup<Value>
      {...rest}
      onValueChange={onValueChange ? (value) => onValueChange(value) : undefined}
      className={cn('flex flex-col gap-sp-sm', className)}
    />
  );
}

/** Props for `Radio`. */
export interface RadioProps<Value = string> {
  /** The value the group takes when this radio is chosen. */
  value: Value;
  /** The radio's visible name. Clicking it chooses the radio. */
  label: ReactNode;
  /** Help text under the label. */
  description?: ReactNode;
  /** Dims this radio and stops it being chosen. */
  disabled?: boolean;
  className?: string;
}

/** One choice in a `RadioGroup`, with its label. */
export function Radio<Value = string>({ value, label, description, disabled, className }: RadioProps<Value>) {
  return (
    <div className={cn('flex flex-col gap-sp-xs', className)}>
      <label
        data-disabled={disabled ? '' : undefined}
        className="group flex cursor-pointer items-start gap-sp-sm font-ui text-caption text-chrome-text-primary data-disabled:cursor-not-allowed data-disabled:opacity-40"
      >
        <BaseRadio.Root
          value={value}
          disabled={disabled}
          className={cn(
            'flex size-5 shrink-0 items-center justify-center rounded-pill border border-chrome-border-strong bg-chrome-surface',
            'data-checked:border-accent-text data-checked:bg-accent-subtle',
            choiceBoxStates,
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection-input',
          )}
        >
          <BaseRadio.Indicator className="size-2.5 rounded-pill bg-accent-text" />
        </BaseRadio.Root>
        <span className="leading-5">{label}</span>
      </label>
      {description != null && (
        <p className="pl-7 font-ui text-caption text-chrome-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
