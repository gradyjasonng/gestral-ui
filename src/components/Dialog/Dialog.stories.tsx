import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Dialog } from './Dialog';
import { Text } from '@primitives';
import { Button } from '@components/Button/Button';

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: { open: false, onClose: () => {}, title: 'Delete this page?', children: null },
  render: function Render({ title }) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <Button size="sm" onClick={() => setOpen(true)}>
          Open dialog
        </Button>
        <Dialog
          open={open}
          onClose={close}
          title={title}
          actions={
            <>
              <Button size="sm" onClick={close}>
                Keep it
              </Button>
              <Button size="sm" active onClick={close}>
                Delete
              </Button>
            </>
          }
        >
          <Text variant="bodySmall" className="text-chrome-text-secondary">
            Its layers go with it.
          </Text>
        </Dialog>
      </>
    );
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `open` shows it; `actions` and Escape close it by setting `open` back to `false`. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Open dialog' });
    const dialog = canvasElement.querySelector('dialog')!;

    await userEvent.click(trigger);
    await expect(dialog.open).toBe(true);
    await expect(canvas.getByRole('dialog', { name: 'Delete this page?' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Keep it' }));
    await waitFor(() => expect(dialog.open).toBe(false));

    await userEvent.click(trigger);
    // What the browser fires for Escape; a synthetic key press doesn't reach a native dialog.
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(dialog.open).toBe(false));
  },
};
