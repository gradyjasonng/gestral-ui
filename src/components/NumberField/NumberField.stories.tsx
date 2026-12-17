import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { NumberField } from './NumberField';
import { Field } from '../Field/Field';

const meta = {
  title: 'Forms/NumberField',
  component: NumberField,
  tags: ['autodocs'],
  args: { 'aria-label': 'Width', min: 0, max: 1000 },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The value is a real number, or `null` when the field is empty. Arrow keys step by 1, Shift by
 * `largeStep` (10), Alt by `smallStep` (0.1), and the stepper buttons do the same.
 */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<number | null>(100);
    return (
      <>
        <NumberField {...args} value={value} onValueChange={setValue} />
        <output className="mt-sp-sm block font-ui text-caption text-chrome-text-secondary">value: {String(value)}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Width' });
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}');
    await expect(canvas.getByText('value: 101')).toBeInTheDocument();
    await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}');
    await expect(canvas.getByText('value: 111')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Decrease' }));
    await expect(canvas.getByText('value: 110')).toBeInTheDocument();
  },
};

/** `unit` — a suffix for display only. It is never part of the value. */
export const WithUnit: Story = {
  args: { defaultValue: 320, unit: 'px' },
};

/**
 * `scrubLabel` — a short label that scrubs the value when dragged sideways, like an inspector
 * field. It is decoration: the keyboard and the stepper buttons do the same, and dragging does
 * not work in Safari.
 */
export const WithScrubLabel: Story = {
  args: { defaultValue: 24, scrubLabel: 'W', unit: 'px' },
};

/** `format` — an `Intl.NumberFormat` option set, here a percentage. The value is still 0 to 1. */
export const Formatted: Story = {
  args: { defaultValue: 0.25, min: 0, max: 1, step: 0.05, format: { style: 'percent' } },
};

/** Inside a `Field`, the label names the number and the error is read out with it. */
export const InField: Story = {
  args: { 'aria-label': undefined, defaultValue: 2000 },
  render: (args) => (
    <Field label="Width" error="Width can be at most 1000.">
      <NumberField {...args} />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Width' });
    await expect(input).toHaveAccessibleDescription(/at most 1000/);
  },
};

/** `disabled` — dimmed, and neither typing nor the steppers change it. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 100 },
};
