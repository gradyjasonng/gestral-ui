import type { ElementType, ReactNode } from 'react';
import { LinkComponentContext } from '@lib/linkComponent';

/** Props for `GestralProvider`. */
export interface GestralProviderProps {
  /**
   * The component every internal link renders through, so navigation is client-side in your
   * router: pass Next's `Link` (`import Link from 'next/link'`) or your router's equivalent. It
   * must render an anchor, accept `href` and the usual anchor attributes, and forward its ref.
   * External URLs, `mailto:` and `tel:` links, and links with `target="_blank"` always render a
   * plain `<a>`. Left unset, every link is a plain `<a>`.
   */
  linkComponent?: ElementType;
  children: ReactNode;
}

/**
 * Wrap your app once so every component that renders a link (`Button`, `Card`, `Link`,
 * `AssetCard`, `SiteRail`, `MobileNav` and the rest) uses your router's link component.
 */
export function GestralProvider({ linkComponent, children }: GestralProviderProps) {
  return <LinkComponentContext.Provider value={linkComponent ?? null}>{children}</LinkComponentContext.Provider>;
}
