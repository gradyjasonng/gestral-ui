import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Field } from './Field';
import { InputText } from '../InputText/InputText';

const meta = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
  args: { label: 'Project name', children: null },
  render: (args) => (
    <Field {...args}>
      <InputText placeholder="Untitled" />
    </Field>
  ),
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A label above one control. Clicking the label focuses the control, and the control is named by it. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Project name');
    await userEvent.click(within(canvasElement).getByText('Project name'));
    await expect(input).toHaveFocus();
  },
};

/** `description` — help text, linked to the control as its accessible description. */
export const WithDescription: Story = {
  args: { description: 'Shown in the page title and the share link.' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Project name');
    await expect(input).toHaveAccessibleDescription('Shown in the page title and the share link.');
  },
};

/**
 * `error` — marks the control invalid and shows the message in words, never as colour alone.
 * The message is also part of the control's accessible description.
 */
export const WithError: Story = {
  args: { description: 'Shown in the page title.', error: 'A project name is required.' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Project name');
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(/A project name is required\./);
  },
};

/** `disabled` — dims the label, the description and the control, and the control cannot be focused. */
export const Disabled: Story = {
  args: { disabled: true, description: 'Locked while the project is published.' },
  render: (args) => (
    <Field {...args}>
      <InputText defaultValue="Gestral" />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText('Project name')).toBeDisabled();
  },
};
