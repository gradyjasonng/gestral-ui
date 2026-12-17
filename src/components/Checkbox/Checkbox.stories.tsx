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

/**
 * Hover and pressed styles live on the label, so the box reacts when you point at or press the
 * text too, and a disabled checkbox does not. The test checks the rules are in the stylesheet,
 * because a synthetic pointer event cannot trigger `:hover`.
 */
export const HoverAndPressed: Story = {
  play: async () => {
    const selectors = [...document.styleSheets].flatMap((sheet) =>
      [...sheet.cssRules].flatMap(function collect(rule: CSSRule): string[] {
        const inner = 'cssRules' in rule ? [...(rule as CSSGroupingRule).cssRules].flatMap(collect) : [];
        return 'selectorText' in rule ? [(rule as CSSStyleRule).selectorText, ...inner] : inner;
      }),
    );
    for (const name of ['group-not-data-disabled', 'group-hover', 'group-active']) {
      await expect(selectors.some((selector) => selector.includes(name))).toBe(true);
    }
  },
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
    const box = within(canvasElement).getByRole('checkbox');
    await expect(box).toHaveAttribute('aria-disabled', 'true');
  },
};
