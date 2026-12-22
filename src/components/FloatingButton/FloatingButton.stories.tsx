import type { Meta, StoryObj } from '@storybook/react-vite';
import { FloatingButton } from './FloatingButton';

const meta = {
  title: 'Forms/FloatingButton',
  component: FloatingButton,
  tags: ['autodocs'],
} satisfies Meta<typeof FloatingButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A round control over content: at rest, pressed (`aria-pressed`) and disabled. */
export const States: Story = {
  name: 'States',
  render: () => (
    <div className="flex items-center gap-3 bg-canvas-surface p-4">
      <FloatingButton icon="menu" aria-label="Menu" />
      <FloatingButton icon="menu" aria-label="Menu, open" pressed />
      <FloatingButton icon="menu" aria-label="Menu, unavailable" disabled />
    </div>
  ),
};
