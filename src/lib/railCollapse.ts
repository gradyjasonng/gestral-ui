/**
 * Backs `Rail`'s opt-in `collapsible` behaviour. One site-wide preference,
 * kept in localStorage and mirrored onto `<html data-rail-collapsed>`, which
 * `Rail.css` hides collapsible rails by. Set that attribute from the stored
 * value before hydration to avoid a flash of an expanded rail — see
 * `RAIL_COLLAPSED_STORAGE_KEY` for wiring that bootstrap script up.
 */
export const RAIL_COLLAPSED_STORAGE_KEY = 'gestral-ui:rail-collapsed';

export function getStoredRailCollapsed(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(RAIL_COLLAPSED_STORAGE_KEY) === 'true';
}

export function applyRailCollapsed(collapsed: boolean) {
  document.documentElement.setAttribute('data-rail-collapsed', String(collapsed));
}

export function setStoredRailCollapsed(collapsed: boolean) {
  window.localStorage.setItem(RAIL_COLLAPSED_STORAGE_KEY, String(collapsed));
  applyRailCollapsed(collapsed);
}
