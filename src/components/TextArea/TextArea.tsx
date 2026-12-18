import { forwardRef, useImperativeHandle, useLayoutEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@lib/cn';

/** Props for `TextArea`. Also accepts any standard `<textarea>` attribute. */
export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Makes Enter submit the surrounding form, as in a chat box. Shift+Enter still adds a line. */
  submitOnEnter?: boolean;
}

/** Sizes the field to its text. A hidden field has nothing to measure, so it is left alone. */
function fit(field: HTMLTextAreaElement) {
  field.style.height = 'auto';
  if (!field.scrollHeight) return;
  // scrollHeight leaves out the border, which the box-sized height has to include.
  field.style.height = `${field.scrollHeight + field.offsetHeight - field.clientHeight}px`;
}

/**
 * A multi-line text field with the same styling as `InputText`, which grows with its content up
 * to a maximum height and then scrolls. Raise or lower the maximum with a `max-h-*` class.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { submitOnEnter, rows = 1, className, onInput, onKeyDown, ...props },
  ref,
) {
  const field = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => field.current!, []);

  // Covers a `value` set from outside; typing is covered by `onInput`.
  useLayoutEffect(() => {
    if (field.current) fit(field.current);
  }, [props.value]);

  // A new width re-wraps the text, including when a hidden field is first shown.
  useLayoutEffect(() => {
    const element = field.current!;
    let width = element.offsetWidth;
    const observer = new ResizeObserver(() => {
      if (element.offsetWidth === width) return;
      width = element.offsetWidth;
      fit(element);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <textarea
      ref={field}
      rows={rows}
      onInput={(event) => {
        onInput?.(event);
        fit(event.currentTarget);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!submitOnEnter || event.defaultPrevented) return;
        // `isComposing`: Enter is also how an input method accepts a word.
        if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
        event.preventDefault();
        event.currentTarget.form?.requestSubmit();
      }}
      className={cn(
        'block max-h-40 w-full min-w-0 resize-none rounded-sm border border-chrome-border bg-chrome-surface',
        'px-sp-sm py-sp-xs text-caption font-ui text-chrome-text-primary',
        'placeholder:text-chrome-text-muted',
        'focus-visible:outline-none focus-visible:border-chrome-text-secondary',
        'disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      {...props}
    />
  );
});
