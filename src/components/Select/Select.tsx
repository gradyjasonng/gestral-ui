import type { ReactNode } from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
import { Icon } from '@primitives';
import { cn } from '@lib/cn';

/** One choice in a `Select`. */
export interface SelectOption<Value = string> {
  value: Value;
  label: ReactNode;
  disabled?: boolean;
}

/** Props for `Select`. */
export interface SelectProps<Value = string> {
  /** The choices, in order. */
  options: ReadonlyArray<SelectOption<Value>>;
  /** Controlled value. `null` shows the placeholder. Pair with `onValueChange`. */
  value?: Value | null;
  /** Initial value for an uncontrolled select. */
  defaultValue?: Value | null;
  /** Called with the chosen value, not an event. */
  onValueChange?: (value: Value) => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** Dims the select and stops it opening. */
  disabled?: boolean;
  /** Shows the chosen value but does not let the reader change it. */
  readOnly?: boolean;
  /** Marks the field as required in a submitted form. */
  required?: boolean;
  /** Names the field in a submitted form. */
  name?: string;
  /** Names the select when it is used outside a `Field`. */
  'aria-label'?: string;
  className?: string;
}

/**
 * A dropdown for choosing one value from a list. Typeahead, arrow keys and Escape work, and the
 * chosen value is submitted with a form. Inside a `Field` it is named and described by it; on its
 * own, give it an `aria-label`. For a short list on a phone a native picker may suit better, so
 * this one trades that for matching the rest of the system.
 */
export function Select<Value = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled,
  readOnly,
  required,
  name,
  className,
  'aria-label': ariaLabel,
}: SelectProps<Value>) {
  return (
    <BaseSelect.Root<Value>
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => next !== null && onValueChange(next as Value) : undefined}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          'flex w-full min-w-0 items-center justify-between gap-sp-sm rounded-sm border border-chrome-border bg-chrome-surface',
          'px-sp-sm py-sp-xs text-left font-ui text-caption text-chrome-text-primary',
          'focus-visible:border-chrome-text-secondary focus-visible:outline-none',
          'data-invalid:border-status-danger data-disabled:cursor-not-allowed data-disabled:opacity-40',
          className,
        )}
      >
        <BaseSelect.Value placeholder={placeholder} className="truncate data-placeholder:text-chrome-text-muted" />
        <BaseSelect.Icon className="flex text-chrome-text-secondary">
          <Icon name="chevron-down" size="xs" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-50 outline-none">
          <BaseSelect.Popup className="min-w-(--anchor-width) rounded-sm border border-chrome-border bg-chrome-surface p-sp-xs shadow-md outline-none">
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={String(option.value)}
                  value={option.value}
                  disabled={option.disabled}
                  className="flex cursor-default items-center justify-between gap-sp-md rounded-sm px-sp-sm py-sp-xs font-ui text-caption text-chrome-text-primary outline-none data-disabled:opacity-40 data-highlighted:bg-chrome-active"
                >
                  <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="flex text-accent-text">
                    <Icon name="check" size="xs" />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
