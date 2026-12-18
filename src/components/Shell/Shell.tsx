import type { ReactNode } from 'react';
import { Canvas } from '@components/Canvas/Canvas';
import { cn } from '@lib/cn';

/** Props for `Shell`. */
export interface ShellProps {
  /** A full-width row above the rails and canvas, such as a `MobileNav` top bar. */
  overline?: ReactNode;
  /** The left-hand rails, such as a `SiteRail` and a `CanvasRail`. Hidden below `md`. */
  rails: ReactNode;
  /** The scrolling content area. Defaults to an empty `Canvas`. */
  canvas?: ReactNode;
  /** A panel to the right of the canvas, such as an inspector. It scrolls on its own, and like the left rails it is hidden below `md`. Give it its own width. */
  aside?: ReactNode;
  /** A row under the rails, such as a small credit line. Hidden below `md`. */
  footer?: ReactNode;
  className?: string;
}

/** Top-level page grid: rails on the left, scrollable canvas on the right, with optional overline and footer rows. The layout other components (`SiteRail`, `CanvasRail`, `Canvas`) are composed into. */
export function Shell({ overline, rails, canvas = <Canvas />, aside, footer, className }: ShellProps) {
  return (
    <div
      className={cn(
        'grid grid-rows-[auto_1fr_auto] h-dvh bg-canvas-surface',
        aside ? 'grid-cols-[auto_1fr_auto]' : 'grid-cols-[auto_1fr]',
        className,
      )}
    >
      {overline && <div className="col-span-full shrink-0">{overline}</div>}
      <div className="col-start-1 row-start-2 hidden md:flex min-h-0 relative">
        {rails}
      </div>
      <div className="col-start-2 row-start-2 row-span-2 min-w-0 min-h-0 max-h-screen overflow-scroll">{canvas}</div>
      {aside && (
        <div className="col-start-3 row-start-2 row-span-2 hidden md:flex min-h-0 max-h-screen overflow-y-auto border-l border-chrome-border bg-chrome-surface">
          {aside}
        </div>
      )}
      {footer && (
        <div className="col-start-1 row-start-3 hidden md:block border-t border-r border-chrome-border text-right shrink-0">
          {footer}
        </div>
      )}
    </div>
  );
}
