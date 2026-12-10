import { useEffect, useId, useRef, type DialogHTMLAttributes, type ReactNode } from 'react';
import { Stack, Text } from '@primitives';
import { cn } from '@lib/cn';

export interface DialogProps
  extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title' | 'children' | 'onClose' | 'onCancel'> {
  open: boolean;
  /** Called when the reader dismisses the dialog with Escape. Set `open` to `false` in response. */
  onClose: () => void;
  /** Heading, which also names the dialog for assistive technology. */
  title: string;
  children: ReactNode;
  /** Buttons along the bottom, aligned right. */
  actions?: ReactNode;
  className?: string;
}

/**
 * A modal dialog built on the native `<dialog>`, so the focus trap, the inert page behind it and
 * Escape come from the browser. Clicking outside it does nothing.
 */
export function Dialog({ open, onClose, title, children, actions, className, ...rest }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  /** What `open` was last, so closing it ourselves isn't reported back as a dismissal. */
  const wanted = useRef(open);

  useEffect(() => {
    wanted.current = open;
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      {...rest}
      ref={ref}
      aria-labelledby={titleId}
      // Escape asks first, so `open` stays the one source of truth.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Browsers may close it anyway, e.g. on a second Escape or a `<form method="dialog">`.
      onClose={() => {
        if (wanted.current && !ref.current?.open) onClose();
      }}
      className={cn(
        'm-auto w-[min(26rem,calc(100%-2rem))] rounded-lg border border-chrome-border bg-chrome-surface',
        'p-sp-md text-chrome-text-primary shadow-xl backdrop:bg-black/40',
        className,
      )}
    >
      <Stack gap="sm" align="stretch">
        <Text variant="displayMd" as="h2" id={titleId}>
          {title}
        </Text>
        {children}
        {actions && (
          <Stack direction="row" gap="sm" justify="end">
            {actions}
          </Stack>
        )}
      </Stack>
    </dialog>
  );
}
