import { useId, type ReactNode } from 'react';
import { Fieldset } from '@base-ui/react/fieldset';
import { cn } from '@lib/cn';

/** Props for `FieldGroup`. */
export interface FieldGroupProps {
  /** Names the group, read out before each control inside it. */
  legend: ReactNode;
  /** Help text for the whole group. */
  description?: ReactNode;
  /** An error message for the group, shown in words under the controls. */
  error?: ReactNode;
  /** Disables every control in the group. */
  disabled?: boolean;
  /** The group's controls: `Checkbox`es, or a `RadioGroup`. */
  children: ReactNode;
  className?: string;
}

/**
 * A native `fieldset` with a `legend`, for a set of related checkboxes or one radio group. The
 * description and error are linked to the group for assistive technology.
 */
export function FieldGroup({ legend, description, error, disabled, children, className }: FieldGroupProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const hasError = error != null && error !== false && error !== '';
  const describedBy = [description != null && descriptionId, hasError && errorId].filter(Boolean).join(' ');

  return (
    <Fieldset.Root
      disabled={disabled}
      aria-describedby={describedBy || undefined}
      data-invalid={hasError ? '' : undefined}
      className={cn('flex flex-col gap-sp-sm', className)}
    >
      <Fieldset.Legend className="font-ui text-caption font-semibold text-chrome-text-primary data-disabled:opacity-40">
        {legend}
      </Fieldset.Legend>
      {description != null && (
        <p id={descriptionId} className="font-ui text-caption text-chrome-text-secondary">
          {description}
        </p>
      )}
      {children}
      {hasError && (
        <p id={errorId} className="font-ui text-caption text-status-danger">
          {error}
        </p>
      )}
    </Fieldset.Root>
  );
}
