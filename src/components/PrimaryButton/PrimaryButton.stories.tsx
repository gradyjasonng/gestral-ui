import type { Meta, StoryObj } from '@storybook/react-vite';
import { PrimaryButton } from './PrimaryButton';

const meta = {
  title: 'Forms/PrimaryButton',
  component: PrimaryButton,
  tags: ['autodocs'],
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The solid main action in both sizes, with an icon, and disabled. */
export const States: Story = {
  name: 'States',
  render: () => (
    <div className="flex flex-wrap items-center gap-3 bg-chrome-surface p-4">
      <PrimaryButton>Save version</PrimaryButton>
      <PrimaryButton size="sm">Log it</PrimaryButton>
      <PrimaryButton icon="plus">Start a piece</PrimaryButton>
      <PrimaryButton disabled>Save version</PrimaryButton>
    </div>
  ),
};
