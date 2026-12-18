import { forwardRef, type InputHTMLAttributes } from 'react';
import { InputText } from '../InputText/InputText';
import { cn } from '@lib/cn';

/** Props for `DateField`. Also accepts any standard `<input>` attribute except `type`, `value`, `defaultValue`, `onChange`, `min` and `max`, which it redefines. */
export interface DateFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'> {
  /** The date as `yyyy-mm-dd`, or `''` for none. Pair with `onValueChange`. */
  value?: string;
  /** Initial value for an uncontrolled field. */
  defaultValue?: string;
  /** Called with the new `yyyy-mm-dd` string, or `''` when cleared. */
  onValueChange?: (value: string) => void;
  /** Earliest allowed date, `yyyy-mm-dd`. */
  min?: string;
  /** Latest allowed date, `yyyy-mm-dd`. */
  max?: string;
}

/**
 * A date input built on the browser's own date control, so the picker, the keyboard handling and
 * the screen-reader behaviour are the platform's. The value is a plain `yyyy-mm-dd` string, with
 * no timezone to get wrong. Inside a `Field` it is named and described by it; on its own, give it
 * an `aria-label`.
 */
export const DateField = forwardRef<HTMLInputElement, DateFieldProps>(function DateField(
  { onValueChange, className, ...props },
  ref,
) {
  return (
    <InputText
      ref={ref}
      type="date"
      onChange={(event) => onValueChange?.(event.target.value)}
      className={cn('scheme-light-dark', className)}
      {...props}
    />
  );
});
