import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Send me a weekly summary' },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Clicking the label toggles the box, and `onCheckedChange` gets the new state as a boolean. */
export const Default: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(false);
    return <Checkbox {...args} checked={checked} onCheckedChange={setChecked} />;
  },
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox', { name: 'Send me a weekly summary' });
    await expect(box).not.toBeChecked();
    await userEvent.click(within(canvasElement).getByText('Send me a weekly summary'));
    await expect(box).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(box).not.toBeChecked();
  },
};

/** `defaultChecked` — an uncontrolled checkbox that starts checked. */
export const Checked: Story = {
  args: { defaultChecked: true },
};

/** `indeterminate` — a parent that summarises a set: some, but not all, are chosen. */
export const Indeterminate: Story = {
  args: { label: 'Select all pages', indeterminate: true },
};

/** `description` — help text under the label, indented to line up with it. */
export const WithDescription: Story = {
  args: { description: 'Sent on Monday mornings. You can stop it any time.' },
};

/** `disabled` — dimmed, and it cannot be toggled. */
export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('checkbox')).toHaveAttribute('aria-disabled', 'true');
  },
};
