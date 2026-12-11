import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Rail } from './Rail';
import { RAIL_COLLAPSED_STORAGE_KEY } from '@lib/railCollapse';
import { Text } from '@primitives/Text/Text';

const meta = {
  title: 'Shell/Rail',
  component: Rail,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Rail>;

export default meta;
type Story = StoryObj<typeof meta>;

function PlaceholderItem({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={
        wide
          ? 'h-7 mx-2 rounded-sm bg-chrome-border opacity-40'
          : 'w-8 h-8 rounded-sm bg-chrome-border opacity-40 mx-auto'
      }
    />
  );
}

function PlaceholderHeader({ wide = false }: { wide?: boolean }) {
  return (
    <div className="min-h-12 border-b border-chrome-border flex items-center px-3 gap-2 shrink-0">
      <div className="w-5 h-5 rounded-sm bg-chrome-border opacity-60 shrink-0" />
      {wide && <div className="h-3 rounded-sm bg-chrome-border opacity-40 flex-1" />}
    </div>
  );
}

/**
 * Narrow (`w-12`, the default `width`) — icon-column width, the footprint
 * SiteRail uses in its collapsed state. Rail is a pure layout shell here;
 * items shown are unstyled placeholders standing in for real nav content.
 */
export const Narrow: Story = {
  render: () => (
    <div className="flex h-screen bg-canvas-surface">
      <Rail width="w-12" aria-label="Narrow rail">
        <PlaceholderHeader />
        <div className="flex flex-col items-center gap-1 py-2">
          <PlaceholderItem />
          <PlaceholderItem />
          <PlaceholderItem />
        </div>
      </Rail>
      <div className="p-12">
        <Text variant="bodySmall" className="text-canvas-text-secondary">Canvas content area</Text>
      </div>
    </div>
  ),
};

/**
 * Wide (`width="w-[220px]"`) — panel width, the footprint CanvasRail uses
 * for its Pages/TOC content. Pass an explicit `width` string like this
 * whenever the narrow default doesn't fit the content — Rail accepts any
 * Tailwind width class.
 */
export const Wide: Story = {
  render: () => (
    <div className="flex h-screen bg-canvas-surface">
      <Rail width="w-[220px]" aria-label="Wide rail">
        <PlaceholderHeader wide />
        <div className="flex flex-col gap-1 py-2 px-2">
          <PlaceholderItem wide />
          <PlaceholderItem wide />
          <PlaceholderItem wide />
          <PlaceholderItem wide />
        </div>
      </Rail>
      <div className="p-12">
        <Text variant="bodySmall" className="text-canvas-text-secondary">Canvas content area</Text>
      </div>
    </div>
  ),
};

/**
 * Two Rails side by side — the SiteRail + CanvasRail composition pattern
 * used on leaf content pages (see `Shell`'s `CanvasLayout` story). Each
 * Rail needs its own `aria-label` when more than one appears on a page,
 * since they're both `<aside>` landmarks and need to be distinguishable.
 */
export const Compound: Story = {
  render: () => (
    <div className="flex h-screen bg-canvas-surface">
      <Rail width="w-12" aria-label="Primary rail">
        <PlaceholderHeader />
        <div className="flex flex-col items-center gap-1 py-2">
          <PlaceholderItem />
          <PlaceholderItem />
          <PlaceholderItem />
        </div>
      </Rail>
      <Rail width="w-[220px]" aria-label="Secondary rail">
        <PlaceholderHeader wide />
        <div className="flex flex-col gap-1 py-2 px-2">
          <PlaceholderItem wide />
          <PlaceholderItem wide />
          <PlaceholderItem wide />
        </div>
      </Rail>
      <div className="p-12">
        <Text variant="bodySmall" className="text-canvas-text-secondary">Canvas content area</Text>
      </div>
    </div>
  ),
};

/**
 * `collapsible` (off by default) adds a tab on the rail's right edge: hover the
 * edge, then click to hide the rail or bring it back. The choice is saved in
 * localStorage, so it carries across pages.
 */
export const Collapsible: Story = {
  beforeEach: () => {
    const reset = () => {
      localStorage.removeItem(RAIL_COLLAPSED_STORAGE_KEY);
      document.documentElement.removeAttribute('data-rail-collapsed');
    };
    reset();
    return reset;
  },
  render: () => (
    <div className="flex h-screen bg-canvas-surface">
      <Rail width="w-12" aria-label="Primary rail">
        <PlaceholderHeader />
      </Rail>
      <Rail width="w-[220px]" aria-label="Secondary rail" collapsible>
        <PlaceholderHeader wide />
        <div className="flex flex-col gap-1 py-2 px-2">
          <PlaceholderItem wide />
          <PlaceholderItem wide />
          <PlaceholderItem wide />
        </div>
      </Rail>
      <div className="p-12">
        <Text variant="bodySmall" className="text-canvas-text-secondary">Canvas content area</Text>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const rail = canvas.getByRole('complementary', { name: 'Secondary rail' });

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse rail' }));
    await expect(rail).not.toBeVisible();
    await expect(localStorage.getItem(RAIL_COLLAPSED_STORAGE_KEY)).toBe('true');

    await userEvent.click(await canvas.findByRole('button', { name: 'Expand rail' }));
    await expect(rail).toBeVisible();
    await expect(localStorage.getItem(RAIL_COLLAPSED_STORAGE_KEY)).toBe('false');
  },
};
