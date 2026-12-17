import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Select } from './Select';
import { Field } from '../Field/Field';

const OPTIONS = [
  { value: 'none', label: 'No pause' },
  { value: 'week', label: 'One week' },
  { value: 'month', label: 'One month' },
  { value: 'end', label: 'Until I resume', disabled: true },
];

const meta = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
  args: { options: OPTIONS, 'aria-label': 'Pause', placeholder: 'Choose…' },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-72 h-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opens on click, chooses with a click or Enter, and `onValueChange` gets the value, not an event. */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string | null>(null);
    return <Select {...args} value={value} onValueChange={setValue} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', { name: 'Pause' });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole('option', { name: 'One week' }));
    await waitFor(() => expect(trigger).toHaveTextContent('One week'));
  },
};

/** `defaultValue` — an uncontrolled select that starts with a choice. */
export const WithDefault: Story = {
  args: { defaultValue: 'month' },
};

/** Inside a `Field`, the label names the select and the error is read out with it. */
export const InField: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <Field label="Pause until" description="Reminders stop until then." error="Choose when to resume.">
      <Select {...args} />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('combobox', { name: 'Pause until' });
    await expect(trigger).toHaveAccessibleDescription(/Choose when to resume\./);
  },
};

/** `disabled` — dimmed, and it does not open. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'week' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('combobox')).toBeDisabled();
  },
};
