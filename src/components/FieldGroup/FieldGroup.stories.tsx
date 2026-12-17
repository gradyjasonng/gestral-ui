import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { FieldGroup } from './FieldGroup';
import { Checkbox } from '../Checkbox/Checkbox';
import { Radio, RadioGroup } from '../RadioGroup/RadioGroup';

const meta = {
  title: 'Forms/FieldGroup',
  component: FieldGroup,
  tags: ['autodocs'],
  args: { legend: 'Notify me about', children: null },
  decorators: [
    (Story) => (
      <div className="bg-chrome-surface p-8 w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FieldGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A `fieldset` and `legend` around related checkboxes. The group is named by its legend. */
export const Checkboxes: Story = {
  render: (args) => (
    <FieldGroup {...args}>
      <Checkbox label="Comments" defaultChecked />
      <Checkbox label="Mentions" />
      <Checkbox label="Releases" />
    </FieldGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('group', { name: 'Notify me about' })).toBeInTheDocument();
  },
};

/** Around a `RadioGroup`, with a `description` and an `error` that are read out with the group. */
export const WithRadiosAndError: Story = {
  args: { legend: 'Visibility', description: 'Who can open this page.', error: 'Choose who can see this page.' },
  render: (args) => (
    <FieldGroup {...args}>
      <RadioGroup>
        <Radio value="public" label="Anyone with the link" />
        <Radio value="team" label="People on my team" />
        <Radio value="private" label="Only me" />
      </RadioGroup>
    </FieldGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Visibility' });
    await expect(group).toHaveAccessibleDescription(/Who can open this page\..*Choose who can see this page\./);
  },
};

/** `disabled` — every control in the group is disabled with it. */
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <FieldGroup {...args}>
      <Checkbox label="Comments" defaultChecked />
      <Checkbox label="Mentions" />
    </FieldGroup>
  ),
};
