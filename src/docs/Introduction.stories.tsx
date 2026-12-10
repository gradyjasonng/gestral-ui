import type { Meta, StoryObj } from '@storybook/react-vite';
import { Artboard } from '@components/Artboard/Artboard';
import { Comment } from '@components/Comment/Comment';
import { Connector } from '@components/Connector/Connector';
import { LayerList } from '@components/LayerList/LayerList';
import { Text } from '@primitives';

/** Live specimens embedded in the Introduction page. Hidden from the sidebar. */
const meta = {
  title: 'Internal/Introduction specimens',
  tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Frames: Story = {
  render: () => (
    <div className="bg-canvas-surface p-8">
      <Artboard label="outer-frame" withHandles>
        <div className="grid gap-6 p-6 sm:grid-cols-2">
          <Artboard label="live-content" tone="interactive">
            <Text variant="body" className="bg-chrome-surface p-4">A mini-app or prototype</Text>
          </Artboard>
          <Artboard label="embedded-content" tone="external">
            <Text variant="body" className="bg-chrome-surface p-4">A third-party embed</Text>
          </Artboard>
        </div>
      </Artboard>
    </div>
  ),
};

export const Connected: Story = {
  render: () => (
    <div className="relative flex justify-between gap-16 bg-canvas-surface p-8">
      <Artboard label="sketch" className="max-w-48">
        <Text id="intro-from" variant="body" className="bg-chrome-surface p-4">An opinion</Text>
      </Artboard>
      <Artboard label="component" className="max-w-48">
        <Text id="intro-to" variant="body" className="bg-chrome-surface p-4">A rule an agent reads</Text>
      </Artboard>
      <Connector
        from={{ id: 'intro-from', side: 'right' }}
        to={{ id: 'intro-to', side: 'left' }}
        variant="flow"
      />
    </div>
  ),
};

export const Annotated: Story = {
  render: () => (
    <div className="bg-canvas-surface p-8">
      <Text variant="prose">
        Longform writing can carry a comment where a footnote would go.{' '}
        <Comment by="Grady">Hover, tap or tab to read it.</Comment>
      </Text>
    </div>
  ),
};

export const Layers: Story = {
  render: () => (
    <div className="w-64 bg-chrome-surface p-4">
      <LayerList
        items={[
          { label: 'outer-frame', href: '#outer-frame', depth: 2, active: true },
          { label: 'live-content', href: '#live-content', depth: 3 },
          { label: 'embedded-content', href: '#embedded-content', depth: 3 },
        ]}
      />
    </div>
  ),
};
