import type { ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field as BaseField } from '@base-ui/react/field';
import { Icon } from '@primitives';
import { cn } from '@lib/cn';
import { choiceBoxStates } from '@lib/choiceBox';

/** Props for `Checkbox`. */
export interface CheckboxProps {
  /** The checkbox's visible name. Clicking it toggles the checkbox. */
  label: ReactNode;
  /** Help text under the label. */
  description?: ReactNode;
  /** Controlled state. Pair with `onCheckedChange`. */
  checked?: boolean;
  /** Initial state for an uncontrolled checkbox. */
  defaultChecked?: boolean;
  /** Called with the new state, not an event. */
  onCheckedChange?: (checked: boolean) => void;
  /** A mixed state, for a parent that summarises a set. A click still sets it to checked. */
  indeterminate?: boolean;
  /** Dims the checkbox and stops it being toggled. */
  disabled?: boolean;
  /** Shows the state but does not let the reader change it. */
  readOnly?: boolean;
  /** Marks the field as required in a submitted form. */
  required?: boolean;
  /** Names the field in a submitted form. */
  name?: string;
  /** The value submitted when checked. */
  value?: string;
  className?: string;
}

/**
 * A checkbox with its label. The state is reported as a plain boolean through `onCheckedChange`.
 * To group several, wrap them in a `FieldGroup`. The box uses `chrome-border-strong` and the
 * mark uses `accent-text`, so both hold their contrast in light and dark mode.
 */
export function Checkbox({
  label,
  description,
  onCheckedChange,
  indeterminate,
  disabled,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <BaseField.Root disabled={disabled} className={cn('flex flex-col gap-sp-xs', className)}>
      <BaseField.Label className="group flex cursor-pointer items-start gap-sp-sm font-ui text-caption text-chrome-text-primary data-disabled:cursor-not-allowed data-disabled:opacity-40">
        <BaseCheckbox.Root
          {...rest}
          indeterminate={indeterminate}
          onCheckedChange={onCheckedChange ? (checked) => onCheckedChange(checked) : undefined}
          className={cn(
            'flex size-5 shrink-0 items-center justify-center rounded-sm border border-chrome-border-strong bg-chrome-surface',
            'data-checked:border-accent-text data-checked:bg-accent-subtle data-indeterminate:border-accent-text data-indeterminate:bg-accent-subtle',
            choiceBoxStates,
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection-input',
          )}
        >
          <BaseCheckbox.Indicator className="flex text-accent-text">
            {indeterminate ? <span className="h-0.5 w-2.5 rounded-pill bg-current" /> : <Icon name="check" size="xs" />}
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
        <span className="leading-5">{label}</span>
      </BaseField.Label>
      {description != null && (
        <BaseField.Description className="pl-7 font-ui text-caption text-chrome-text-secondary">
          {description}
        </BaseField.Description>
      )}
    </BaseField.Root>
  );
}
