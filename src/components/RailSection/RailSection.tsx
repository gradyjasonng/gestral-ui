import type { ReactNode } from 'react';
import { Stack, Text } from '@primitives';
import { cn } from '@lib/cn';

/** Props for `RailSection`. */
export interface RailSectionProps {
  /** Section heading (e.g. "Layers", "Info", "Up Next") */
  label: string;
  children: ReactNode;
  /** A control at the right end of the heading, such as a small `Button` that clears the section. */
  action?: ReactNode;
  className?: string;
}

/** A labelled section within a `Rail` — an eyebrow-style heading above arbitrary content (e.g. a TOC list or metadata list). */
export function RailSection({ label, children, action, className }: RailSectionProps) {
  const heading = (
    <Text variant="eyebrow" as="p" className="px-sp-sm py-1.5 text-chrome-text-secondary select-none">
      {label}
    </Text>
  );

  return (
    <Stack direction="col" gap="xs" className={cn(className)}>
      {action ? (
        <Stack direction="row" align="center" justify="between" gap="sm">
          {heading}
          {action}
        </Stack>
      ) : (
        heading
      )}
      {children}
    </Stack>
  );
}
