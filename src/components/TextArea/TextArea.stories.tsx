import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TextArea } from './TextArea';

const meta = {
  title: 'Forms/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  args: { 'aria-label': 'Example field' },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Starts one line tall and grows as lines are added. Enter adds a line. */
export const Default: Story = {
  args: { placeholder: 'Write a note…' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    const oneLine = field.offsetHeight;
    await userEvent.type(field, 'First{Enter}Second{Enter}Third');
    await expect(field).toHaveValue('First\nSecond\nThird');
    await expect(field.offsetHeight).toBeGreaterThan(oneLine);
    await userEvent.clear(field);
    await expect(field.offsetHeight).toBe(oneLine);
  },
};

const onSubmit = fn((event: { preventDefault: () => void }) => event.preventDefault());

/** `submitOnEnter` — Enter submits the form around the field; Shift+Enter adds a line. */
export const SubmitOnEnter: Story = {
  args: { submitOnEnter: true, placeholder: 'Message' },
  render: (args) => (
    <form onSubmit={onSubmit}>
      <TextArea {...args} />
    </form>
  ),
  play: async ({ canvasElement }) => {
    onSubmit.mockClear();
    const field = within(canvasElement).getByRole('textbox');
    await userEvent.type(field, 'Hello{Shift>}{Enter}{/Shift}there');
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.type(field, '{Enter}');
    await expect(onSubmit).toHaveBeenCalledOnce();
    await expect(field).toHaveValue('Hello\nthere');
  },
};

/** `disabled` — dimmed and non-interactive. */
export const Disabled: Story = {
  args: { disabled: true, value: 'Closed for comments.' },
};
