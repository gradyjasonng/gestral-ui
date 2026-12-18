import { Stack, type IconName } from '@primitives';
import { Button } from '@components/Button/Button';
import { DEFAULT_ARTBOARD_ICON } from '@lib/defaultArtboardIcon';

/** How far a `LayerList` row is indented: 0, 1 or 2 levels. */
export type NodeIndent = 0 | 1 | 2;

// Indent by padding a wrapper around the row, not by a margin on the `Button`
// (the row is full width, so a margin pushes it past the rail) or a `pl-*` on
// it (which would replace its base `p-sp-sm` inset, breaking alignment with
// RailSection's label and PageList's items at depth 0).
const indentPadding: Record<NodeIndent, string> = {
  0: '',
  1: 'pl-4',
  2: 'pl-8',
};

/** One row of a `LayerList`. */
export interface TocItem {
  label: string;
  /** Where the row links to, as in a page's table of contents. Omit it for a row that is only selected (see `LayerList`'s `value`). */
  href?: string;
  /** Identifies the row for selection. Defaults to `href`. Needed on rows without an `href`. */
  id?: string;
  /**
   * Nesting depth: `2` is top-level, `3` is one level nested, `4` two levels,
   * etc. — mirrors markdown heading depth (h2/h3) but also fits arbitrarily
   * nested Artboards. Depths beyond what `NodeIndent` supports (3 levels)
   * flatten to the deepest available indent.
   */
  depth?: number;
  active?: boolean | 'secondary';
  /** Leading icon for the row. Defaults to `DEFAULT_ARTBOARD_ICON` (a frame) — the same fallback `Artboard`'s own label uses; set it to use a different icon for this entry. */
  icon?: IconName;
}

function indentForDepth(depth?: number): NodeIndent {
  return Math.min(Math.max((depth ?? 2) - 2, 0), 2) as NodeIndent;
}

/** Props for `LayerList`. */
export interface LayerListProps {
  /** The rows, in order. */
  items: TocItem[];
  /** The selected row's `id` (or `href`). Rows are marked `active` to match, so the list is controlled: pair it with `onValueChange`. Omit it to leave each row's own `active` as given. */
  value?: string | null;
  /** Called with the `id` (or `href`) of the row that was clicked. A row with an `href` still follows its link. */
  onValueChange?: (id: string) => void;
  className?: string;
}

/** Translates a page's table-of-contents (`TocItem[]`, nestable via `depth`) into a rail's "Layers" list — e.g. an article's headings/Artboards. Each row leads with a frame icon (per-item overridable via `TocItem.icon`) to echo the Figma layers metaphor. Render inside a `RailSection label="Layers"`. */
export function LayerList({ items, value, onValueChange, className }: LayerListProps) {
  return (
    <Stack direction="col" gap="xs" className={className}>
      {items.map((item) => {
        const id = item.id ?? item.href ?? item.label;
        return (
        <div key={id} className={indentPadding[indentForDepth(item.depth)]}>
          <Button
            variant="horizontal"
            size="sm"
            icon={item.icon ?? DEFAULT_ARTBOARD_ICON}
            href={item.href}
            active={value === undefined ? item.active : id === value}
            onClick={onValueChange ? () => onValueChange(id) : undefined}
          >
            {item.label}
          </Button>
        </div>
        );
      })}
    </Stack>
  );
}
