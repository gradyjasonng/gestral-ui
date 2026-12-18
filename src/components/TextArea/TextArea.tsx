import { forwardRef, useImperativeHandle, useLayoutEffect, useRef, type Ref, type TextareaHTMLAttributes } from 'react';
import { Field } from '@base-ui/react/field';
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
 * to a maximum height and then scrolls. Raise or lower the maximum with a `max-h-*` class. Inside a
 * `Field` it is named, described and marked invalid for assistive technology automatically; on its
 * own, give it an `aria-label`.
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
    <Field.Control
      // Base UI's field control renders an `<input>` unless told otherwise.
      render={<textarea />}
      ref={field as Ref<HTMLElement>}
      onInput={(event) => {
        (onInput as TextareaHTMLAttributes<HTMLTextAreaElement>['onInput'])?.(event as never);
        fit(event.currentTarget as unknown as HTMLTextAreaElement);
      }}
      onKeyDown={(event) => {
        (onKeyDown as TextareaHTMLAttributes<HTMLTextAreaElement>['onKeyDown'])?.(event as never);
        if (!submitOnEnter || event.defaultPrevented) return;
        // `isComposing`: Enter is also how an input method accepts a word.
        if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
        event.preventDefault();
        (event.currentTarget as unknown as HTMLTextAreaElement).form?.requestSubmit();
      }}
      className={cn(
        'block max-h-40 w-full min-w-0 resize-none rounded-sm border border-chrome-border bg-chrome-surface',
        'px-sp-sm py-sp-xs text-caption font-ui text-chrome-text-primary',
        'placeholder:text-chrome-text-muted',
        'focus-visible:outline-none focus-visible:border-chrome-text-secondary',
        'data-invalid:border-status-danger',
        'disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      // `rows` and the textarea-only attributes sit outside Base UI's input-shaped prop types.
      {...({ rows, ...props } as object)}
    />
  );
});
