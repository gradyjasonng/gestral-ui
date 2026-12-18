import { useEffect, useId, useRef, type DialogHTMLAttributes, type ReactNode } from 'react';
import { Stack, Text } from '@primitives';
import { cn } from '@lib/cn';

/** Props for `Dialog`. Also accepts any standard `<dialog>` attribute except those it redefines. */
export interface DialogProps
  extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title' | 'children' | 'onClose' | 'onCancel'> {
  /** Whether the dialog is showing. Controlled: change it in response to `onClose` and to your own buttons. */
  open: boolean;
  /** Called when the reader dismisses the dialog with Escape. Set `open` to `false` in response. */
  onClose: () => void;
  /** Heading, which also names the dialog for assistive technology. */
  title: string;
  children: ReactNode;
  /** Buttons along the bottom, aligned right. */
  actions?: ReactNode;
  /**
   * When true, a click on the backdrop outside the dialog also asks to close it, as on a desktop
   * modal. Off by default: the mobile menu uses the same component and must not close on a stray tap.
   */
  dismissOnOutsideClick?: boolean;
  className?: string;
}

/**
 * A modal dialog built on the native `<dialog>`, so the focus trap, the inert page behind it and
 * Escape come from the browser. Clicking outside it does nothing unless `dismissOnOutsideClick` is set.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  dismissOnOutsideClick = false,
  className,
  onClick,
  ...rest
}: DialogProps) {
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
      // A click on the backdrop targets the <dialog> itself. Padding is also the <dialog>, so
      // check the pointer against its box before asking to close.
      onClick={(event) => {
        onClick?.(event);
        if (!dismissOnOutsideClick || event.target !== ref.current) return;
        const box = event.currentTarget.getBoundingClientRect();
        const inside =
          event.clientX >= box.left &&
          event.clientX <= box.right &&
          event.clientY >= box.top &&
          event.clientY <= box.bottom;
        if (!inside) onClose();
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
