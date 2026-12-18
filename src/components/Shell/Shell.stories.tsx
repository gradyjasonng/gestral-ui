import type { Meta, StoryObj } from '@storybook/react-vite';
import { Shell } from './Shell';
import { Canvas } from '@components/Canvas/Canvas';
import { SiteRail } from '@components/SiteRail/SiteRail';
import { MobileNav } from '@components/MobileNav/MobileNav';
import { CanvasRail } from '@components/CanvasRail/CanvasRail';
import { Page } from '@components/Page/Page';
import { navItems, externalLinks } from '@components/SiteRail/__fixtures__';
import { Default as CanvasRailDefault } from '@components/CanvasRail/CanvasRail.stories';
import { Text, Stack } from '@primitives';
import { Artboard } from '@components/Artboard/Artboard';
import {
  Default as ArtboardDefault,
  Interactive as ArtboardInteractive,
  External as ArtboardExternal,
} from '@components/Artboard/Artboard.stories';
import { Default as PageDefault } from '@components/Page/Page.stories';

const meta = {
  title: 'Shell/Shell',
  component: Shell,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Shell>;

export default meta;
type Story = StoryObj<typeof meta>;

const VerticalCanvasContent = () => (
  <Canvas className="p-12">
    <Stack direction="col" gap="lg">
      <Artboard {...ArtboardDefault.args!} />
      <Artboard {...ArtboardInteractive.args!} />
      <Artboard {...ArtboardExternal.args!} />
    </Stack>
  </Canvas>
);

const PageContent = () => <Page {...PageDefault.args!} />;

/**
 * Full leaf-page composition: a collapsed SiteRail plus CanvasRail in the
 * `rails` slot, and a vertically-arranged page of Artboards in the `canvas`
 * slot. This is the layout to reach for on an actual content page (e.g. a
 * blog post or case study) — two rails narrow the canvas but give readers
 * both site nav and in-page (Pages/TOC) navigation at once.
 */
export const CanvasLayout: Story = {
  name: 'Canvas Layout',
  render: () => (
    <Shell
      rails={
        <>
          <SiteRail items={navItems} externalLinks={externalLinks} siteName="Gestral UI" />
          <CanvasRail {...CanvasRailDefault.args!} />
        </>
      }
      canvas={<VerticalCanvasContent />}
    />
  ),
};

/**
 * Top-level index-page composition: an expanded SiteRail alone (no
 * CanvasRail) in the `rails` slot, paired with a Page in the `canvas` slot.
 * Use this layout for index pages where there's no sibling
 * "Pages" list or table of contents to show — just the top-level site nav.
 */
export const PageLayout: Story = {
  name: 'Page Layout',
  render: () => (
    <Shell
      rails={<SiteRail items={navItems} externalLinks={externalLinks} siteName="Gestral UI" expanded />}
      canvas={<PageContent />}
    />
  ),
};

/**
 * `aside` adds a panel to the right of the canvas, such as an inspector. It scrolls on its own and,
 * like the left rails, is hidden below `md`. Give it its own width.
 */
export const WithAside: Story = {
  name: 'With Aside',
  render: () => (
    <Shell
      rails={<SiteRail items={navItems} externalLinks={externalLinks} siteName="Gestral UI" expanded />}
      canvas={<PageContent />}
      aside={
        <Stack direction="col" gap="sm" padding="md" className="w-64">
          <Text variant="bodySmall">Inspector</Text>
        </Stack>
      }
    />
  ),
};

/**
 * Mobile composition: a MobileNav in the `overline` slot provides the top
 * bar + drawer below `md`, while the rails column hides itself
 * (`hidden md:flex`) and the canvas fills the full width. On `md` and up the
 * MobileNav disappears and the rails return — one Shell serves both. View
 * this story in a small viewport to see the top bar.
 */
export const MobileLayout: Story = {
  name: 'Mobile Layout',
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Shell
      overline={<MobileNav items={navItems} siteName="Gestral UI" subtitle="Blog" />}
      rails={<SiteRail items={navItems} externalLinks={externalLinks} siteName="Gestral UI" />}
      canvas={<VerticalCanvasContent />}
    />
  ),
};
