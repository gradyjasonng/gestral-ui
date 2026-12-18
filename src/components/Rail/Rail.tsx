import { useEffect, useId, useSyncExternalStore, type ReactNode } from 'react';
import { Stack } from '@primitives/Stack/Stack';
import { Icon } from '@primitives/Icon/Icon';
import { cn } from '@lib/cn';
import { applyRailCollapsed, getStoredRailCollapsed, setStoredRailCollapsed } from '@lib/railCollapse';
import './Rail.css';

/** Props for `Rail`. */
export interface RailProps {
  children: ReactNode;
  /** A Tailwind width class for the rail. Defaults to `w-12`. */
  width?: string;
  /** Accessible label for the aside landmark (required when multiple Rails are on a page) */
  'aria-label'?: string;
  /**
   * Opts in to collapsing: hovering the rail's right edge reveals a tab that
   * hides the rail, or brings it back. The choice is remembered across pages
   * and shared by every collapsible Rail. Off by default.
   */
  collapsible?: boolean;
  className?: string;
}

function subscribeToCollapsed(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-rail-collapsed'] });
  return () => observer.disconnect();
}

const getCollapsed = () => document.documentElement.getAttribute('data-rail-collapsed') === 'true';
const getServerCollapsed = () => false;

/** Generic bordered, vertically-scrolling `<aside>` — the shared shell `SiteRail` and `CanvasRail` build on. */
export function Rail({ children, width = 'w-12', collapsible = false, className, 'aria-label': ariaLabel }: RailProps) {
  const id = useId();
  const collapsed = useSyncExternalStore(subscribeToCollapsed, getCollapsed, getServerCollapsed);

  useEffect(() => {
    if (collapsible) applyRailCollapsed(getStoredRailCollapsed());
  }, [collapsible]);

  const rail = (
    <Stack
      as="aside"
      id={collapsible ? id : undefined}
      aria-label={ariaLabel}
      className={cn(
        'shrink-0 self-stretch',
        'bg-chrome-surface border-r border-chrome-border overflow-y-auto',
        width,
        className,
      )}
    >
      {children}
    </Stack>
  );

  if (!collapsible) return rail;

  const label = collapsed ? 'Expand rail' : 'Collapse rail';

  return (
    // The tab sits outside the <aside>, which scrolls (and so clips) its
    // content, and stays put when the aside is hidden.
    <div data-rail-collapsible className="relative flex shrink-0 self-stretch min-h-0">
      {rail}
      {/* A thin strip straddling the rail's edge: hovering it reveals the tab. */}
      <div className="group/rail-edge absolute inset-y-0 left-full z-30 -ml-1 w-5">
        <button
          type="button"
          aria-label={label}
          aria-expanded={!collapsed}
          aria-controls={id}
          title={label}
          onClick={() => setStoredRailCollapsed(!collapsed)}
          className={cn(
            'absolute left-1 top-1/2 -translate-y-1/2 flex h-12 w-4 items-center justify-center cursor-pointer',
            'rounded-r-md border border-l-0 border-chrome-border bg-chrome-surface shadow-sm',
            'text-chrome-text-secondary hover:text-chrome-text-primary',
            // Touch screens have nothing to hover with, so the tab stays visible.
            'opacity-0 transition-opacity group-hover/rail-edge:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100',
          )}
        >
          <Icon name={collapsed ? 'chevron-right' : 'chevron-left'} size="sm" />
        </button>
      </div>
    </div>
  );
}
