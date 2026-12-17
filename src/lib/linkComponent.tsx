import { createContext, useContext, type AnchorHTMLAttributes, type ElementType } from 'react';

/** The consumer's link component (Next's `Link`, a router's `Link`), or `null` for a plain anchor. */
export const LinkComponentContext = createContext<ElementType | null>(null);

/** A scheme (`https:`, `mailto:`, `tel:`) or a protocol-relative `//` URL: not for a client-side router. */
const EXTERNAL_HREF = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

/**
 * The tag to render for a link: the provider's `linkComponent` for an internal `href`, and a plain
 * `a` otherwise. External URLs, `mailto:`/`tel:` links and links that open a new tab are left to
 * the browser, since a client-side router cannot handle them.
 */
export function useLinkTag(href: string | undefined, target?: string): ElementType {
  const linkComponent = useContext(LinkComponentContext);
  if (linkComponent == null || href == null || EXTERNAL_HREF.test(href) || target === '_blank') return 'a';
  return linkComponent;
}

/** An anchor that goes through `useLinkTag`, for the places that render a bare link (a logo). */
export function LinkAnchor({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const Tag = useLinkTag(href, props.target);
  return <Tag href={href} {...props} />;
}
