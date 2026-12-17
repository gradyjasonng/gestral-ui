import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Radio, RadioGroup } from './RadioGroup';

const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: { 'aria-label': 'Visibility', children: null },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * One value is chosen. `onValueChange` gets the chosen value, not an event. Clicking a label
 * chooses its radio, and the arrow keys move between them.
 */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('team');
    return (
      <RadioGroup aria-label={args['aria-label']} value={value} onValueChange={(next: string) => setValue(next)}>
        <Radio value="public" label="Anyone with the link" />
        <Radio value="team" label="People on my team" description="Everyone in the Gestral workspace." />
        <Radio value="private" label="Only me" />
      </RadioGroup>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', { name: 'People on my team' })).toBeChecked();
    await userEvent.click(canvas.getByText('Only me'));
    await expect(canvas.getByRole('radio', { name: 'Only me' })).toBeChecked();
    await userEvent.keyboard('{ArrowUp}');
    await expect(canvas.getByRole('radio', { name: 'People on my team' })).toBeChecked();
  },
};

/** `disabled` on one `Radio` — dimmed and skipped by the arrow keys. */
export const DisabledOption: Story = {
  render: (args) => (
    <RadioGroup aria-label={args['aria-label']} defaultValue="public">
      <Radio value="public" label="Anyone with the link" />
      <Radio value="team" label="People on my team" disabled />
    </RadioGroup>
  ),
};
