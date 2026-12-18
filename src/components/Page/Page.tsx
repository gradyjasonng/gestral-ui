import type { ReactNode } from 'react';
import { cn } from '@lib/cn';

/** Props for `Page`. */
export interface PageProps {
  children: ReactNode;
  className?: string;
}

const DEFAULT_WIDTH = 'w-3xl [&>*]:w-3xl';

/** Layout surface for top-level index pages — pairs with an expanded SiteRail, no CanvasRail. */
export function Page({ children, className }: PageProps) {
  return (
    <div
      className={cn(
        DEFAULT_WIDTH,
        'max-w-full mx-auto bg-canvas-surface text-canvas-text-primary canvas-dot-grid',
        className,
      )}
    >
      {children}
    </div>
  );
}
