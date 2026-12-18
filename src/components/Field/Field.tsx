import type { ReactNode } from 'react';
import { Field as BaseField } from '@base-ui/react/field';
import { cn } from '@lib/cn';

/** Props for `Field`. */
export interface FieldProps {
  /** The field's visible name. It labels the control inside, so it is read out with it. */
  label: ReactNode;
  /** Help text under the control. Linked to the control for assistive technology. */
  description?: ReactNode;
  /**
   * An error message. Setting it marks the control invalid and shows the message under it, in
   * words, never as colour alone. Leave it unset when the value is fine.
   */
  error?: ReactNode;
  /** Disables the control inside and dims its label. The description stays at full contrast so it can still be read. */
  disabled?: boolean;
  /** Names the field in a submitted form. */
  name?: string;
  /** One form control: `InputText`, `Select`, `NumberField` and the like. */
  children: ReactNode;
  className?: string;
}

/**
 * Wires a label, help text and an error message to the one control inside it, so the control
 * is named, described and marked invalid for assistive technology without extra props. A
 * control used outside a `Field` still works; give it its own `aria-label`.
 */
export function Field({ label, description, error, disabled, name, children, className }: FieldProps) {
  const hasError = error != null && error !== false && error !== '';
  return (
    <BaseField.Root
      name={name}
      disabled={disabled}
      invalid={hasError ? true : undefined}
      className={cn('flex flex-col gap-sp-xs', className)}
    >
      <BaseField.Label className="font-ui text-caption font-semibold text-chrome-text-primary data-disabled:opacity-40">
        {label}
      </BaseField.Label>
      {children}
      {description != null && (
        <BaseField.Description className="font-ui text-caption text-chrome-text-secondary">
          {description}
        </BaseField.Description>
      )}
      {hasError && (
        <BaseField.Error match className="font-ui text-caption text-status-danger">
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
