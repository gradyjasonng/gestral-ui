import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@lib/cn';
import { useLinkTag } from '@lib/linkComponent';
import { Text, type TextVariant } from '@primitives';

/** How a `Link` is decorated: `underline` (the default) or `subtle`, which has no underline and a quieter text colour. Both turn accent on hover. */
export type LinkVariant = 'underline' | 'subtle';

/** Props for `Link`. Also accepts any standard `<a>` attribute. */
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Controls underline decoration and default color. Does not affect typography. */
  variant?: LinkVariant;
  /** When provided, wraps children in a Text component with this typographic variant. */
  textVariant?: TextVariant;
}

/**
 * Interactive anchor element. Typography is controlled via `textVariant` or by passing
 * a `<Text>` component as children. `variant` controls only decoration and color behavior.
 */
export function Link({ variant = 'underline', textVariant, className, children, ...props }: LinkProps) {
  const content = textVariant ? (
    <Text variant={textVariant} as="span">
      {children}
    </Text>
  ) : children;

  const LinkTag = useLinkTag(props.href, props.target);
  return (
    <LinkTag
      className={cn(
        'cursor-pointer',
        // Force all descendants to inherit the link's color, overriding Text's own color class.
        '**:text-inherit!',
        variant === 'underline' && [
          'text-canvas-text-primary hover:text-accent-text active:text-accent-text',
          'underline decoration-2 decoration-accent-text',
        ],
        variant === 'subtle' && [
          'text-canvas-text-secondary hover:text-accent-text active:text-accent-text',
          'no-underline',
        ],
        className,
      )}
      {...props}
    >
      {content}
    </LinkTag>
  );
}
