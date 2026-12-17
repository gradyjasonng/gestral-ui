import type { Meta, StoryObj } from '@storybook/react-vite';
import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { expect, within } from 'storybook/test';
import { GestralProvider } from './GestralProvider';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Link } from '../Link/Link';

/** Stands in for a router's Link (Next's `Link`): marks itself so the story can tell it was used. */
const RouterLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function RouterLink(props, ref) {
  return <a ref={ref} data-router-link="" {...props} />;
});

const meta = {
  title: 'Foundations/GestralProvider',
  component: GestralProvider,
  tags: ['autodocs'],
  args: { children: null },
} satisfies Meta<typeof GestralProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * With `linkComponent` set, every internal link renders through it. External URLs, `mailto:` and
 * `tel:` links and `target="_blank"` links stay plain anchors, because a client-side router
 * cannot handle them.
 */
export const WithLinkComponent: Story = {
  render: () => (
    <GestralProvider linkComponent={RouterLink}>
      <div className="flex flex-col items-start gap-sp-md bg-canvas-surface p-8">
        <Button href="/work">Internal button</Button>
        <Link href="/about">Internal link</Link>
        <Card href="/notes">Internal card</Card>
        <Link href="https://example.com">External link</Link>
        <Link href="mailto:hi@example.com">Mail link</Link>
        <Link href="/new-tab" target="_blank">New tab link</Link>
      </div>
    </GestralProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const name of ['Internal button', 'Internal link', 'Internal card']) {
      await expect(canvas.getByRole('link', { name })).toHaveAttribute('data-router-link');
    }
    for (const name of ['External link', 'Mail link', 'New tab link']) {
      await expect(canvas.getByRole('link', { name })).not.toHaveAttribute('data-router-link');
    }
  },
};

/** Without a provider, or without `linkComponent`, every link is a plain `<a>`. */
export const Default: Story = {
  render: () => (
    <GestralProvider>
      <Link href="/about">Plain link</Link>
    </GestralProvider>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Plain link' })).not.toHaveAttribute('data-router-link');
  },
};
