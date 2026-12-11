import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { CanvasRail } from './CanvasRail';
import { RailSection } from '@components/RailSection/RailSection';
import { LayerList } from '@components/LayerList/LayerList';
import { MetaList } from '@components/MetaList/MetaList';

const meta = {
  title: 'Shell/CanvasRail',
  component: CanvasRail,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex h-screen bg-canvas-surface">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CanvasRail>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Leaf page — site name/section header, a "Layers" table of contents with
 * the current heading marked `active: true`, and an "Info" metadata block.
 * CanvasRail itself is pure layout; the caller composes `RailSection`s from
 * `LayerList`/`MetaList` (or `PageList` for a "Pages" section) as children.
 * This is the composition to use on an actual content page (e.g. a blog
 * post), where readers need "where am I on this page" navigation alongside
 * the article's metadata.
 */
export const Default: Story = {
  args: {
    title: 'Page Title',
    subtitle: 'gestral.ui',
    children: (
      <>
        <RailSection label="Layers">
          <LayerList
            items={[
              { label: 'Introduction',              href: '#intro',      depth: 2, active: true },
              { label: 'The Problem',               href: '#problem',    depth: 2 },
              { label: 'Early attempts',            href: '#attempts',   depth: 3 },
              { label: 'A cleaner approach',        href: '#approach',   depth: 3 },
              { label: 'Conclusion',                href: '#conclusion', depth: 2 },
            ]}
          />
        </RailSection>
        <hr className="border-chrome-border" />
        <RailSection label="Info">
          <MetaList
            meta={[
              { key: 'Published',    value: 'June 2026' },
              { key: 'Reading time', value: '8 min' },
              { key: 'Tags',         value: ['design', 'systems', 'css'] },
            ]}
          />
        </RailSection>
      </>
    ),
  },
};

/** The content area fills the rail's height, so `mt-auto` on a divider pins
 * everything after it to the bottom, here a short activity feed. */
export const PinnedToBottom: Story = {
  args: {
    title: 'Page Title',
    children: (
      <>
        <RailSection label="Layers">
          <LayerList items={[{ label: 'Introduction', href: '#intro', depth: 2, active: true }]} />
        </RailSection>
        <hr className="border-chrome-border mt-auto" />
        <RailSection label="Activity">
          <MetaList meta={[{ key: 'Updated', value: 'June 2026' }]} />
        </RailSection>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const rail = canvasElement.querySelector<HTMLElement>('[aria-label="Section navigation"]')!;
    const last = rail.querySelector('hr.mt-auto')!.nextElementSibling!;
    await expect(rail.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom).toBeLessThan(24);
  },
};
