import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { DateField } from './DateField';
import { Field } from '../Field/Field';

const meta = {
  title: 'Forms/DateField',
  component: DateField,
  tags: ['autodocs'],
  args: { 'aria-label': 'Start date' },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The value is a plain `yyyy-mm-dd` string with no timezone, and `onValueChange` gets it directly. */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('');
    return (
      <>
        <DateField {...args} value={value} onValueChange={setValue} />
        <output className="mt-sp-sm block font-ui text-caption text-chrome-text-secondary">value: {value || 'empty'}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Start date');
    await userEvent.type(input, '2026-12-17');
    await expect(canvas.getByText('value: 2026-12-17')).toBeInTheDocument();
  },
};

/** `min` and `max` bound the choosable dates, as `yyyy-mm-dd`. */
export const WithRange: Story = {
  args: { defaultValue: '2026-12-17', min: '2026-12-01', max: '2026-12-31' },
};

/** Inside a `Field`, the label names the date and the error is read out with it. */
export const InField: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <Field label="Finish date" error="Finish after the start date.">
      <DateField {...args} />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Finish date');
    await expect(input).toHaveAccessibleDescription(/Finish after the start date\./);
  },
};

/** `disabled` — dimmed, and it cannot be edited. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: '2026-12-17' },
};
