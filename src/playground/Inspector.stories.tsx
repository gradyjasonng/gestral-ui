import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Shell } from '@components/Shell/Shell';
import { Canvas } from '@components/Canvas/Canvas';
import { Rail } from '@components/Rail/Rail';
import { RailSection } from '@components/RailSection/RailSection';
import { Artboard, type ArtboardTone } from '@components/Artboard/Artboard';
import { Button } from '@components/Button/Button';
import { Dialog } from '@components/Dialog/Dialog';
import { Field } from '@components/Field/Field';
import { InputText } from '@components/InputText/InputText';
import { NumberField } from '@components/NumberField/NumberField';
import { Select } from '@components/Select/Select';
import { Checkbox } from '@components/Checkbox/Checkbox';
import { TextArea } from '@components/TextArea/TextArea';
import { Stack, Surface, Text } from '@primitives';

interface Frame {
  id: string;
  name: string;
  width: number;
  height: number;
  tone: ArtboardTone;
  visible: boolean;
  notes: string;
}

const START: Frame[] = [
  { id: 'cover', name: 'Cover', width: 320, height: 200, tone: 'accent', visible: true, notes: '' },
  { id: 'signup', name: 'Sign up', width: 280, height: 240, tone: 'input', visible: true, notes: 'Waiting on copy.' },
  { id: 'embed', name: 'Embed', width: 240, height: 160, tone: 'secondary', visible: true, notes: '' },
];

const TONES = [
  { value: 'accent', label: 'Accent' },
  { value: 'input', label: 'Input' },
  { value: 'secondary', label: 'Secondary' },
];

/**
 * A small design tool built only from Gestral exports: a layer list, a canvas of artboards and an
 * inspector. Everything is controlled. The frames live in one `useState` array, each control reads
 * a value and reports a change, and nothing in Gestral knows what a "frame" is.
 */
function Playground() {
  const [frames, setFrames] = useState(START);
  const [selectedId, setSelectedId] = useState<string | null>('cover');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const selected = frames.find((frame) => frame.id === selectedId) ?? null;

  const update = (patch: Partial<Frame>) =>
    setFrames((all) => all.map((frame) => (frame.id === selectedId ? { ...frame, ...patch } : frame)));

  const remove = () => {
    setFrames((all) => all.filter((frame) => frame.id !== selectedId));
    setSelectedId(null);
    setConfirmDelete(false);
  };

  return (
    <Shell
      rails={
        <Rail width="w-56" aria-label="Layers">
          <RailSection label="Layers">
            <Stack direction="col" gap="xs">
              {frames.map((frame) => (
                <Button
                  key={frame.id}
                  variant="horizontal"
                  size="sm"
                  icon="frame"
                  active={frame.id === selectedId}
                  onClick={() => setSelectedId(frame.id)}
                >
                  {frame.name}
                </Button>
              ))}
            </Stack>
          </RailSection>
        </Rail>
      }
      canvas={
        <Canvas className="p-12">
          <Stack direction="row" gap="xl" align="start">
            <Stack direction="row" gap="xl" align="start" wrap className="flex-1">
              {frames
                .filter((frame) => frame.visible)
                .map((frame) => (
                  <Artboard
                    key={frame.id}
                    label={frame.name}
                    tone={frame.tone}
                    isAlwaysOutlined={frame.id === selectedId}
                    withHandles={frame.id === selectedId}
                    style={{ width: frame.width, height: frame.height }}
                  >
                    <Text variant="bodySmall" className="text-canvas-text-secondary">
                      {frame.width} × {frame.height}
                    </Text>
                  </Artboard>
                ))}
            </Stack>
            <Surface palette="chrome" className="w-64 shrink-0 rounded-lg" aria-label="Inspector" as="aside">
              <Stack direction="col" gap="md" padding="md">
                {selected == null ? (
                  <Text variant="bodySmall" className="text-chrome-text-secondary">
                    Select a layer to edit it.
                  </Text>
                ) : (
                  <>
                    <Field label="Name">
                      <InputText value={selected.name} onChange={(event) => update({ name: event.target.value })} />
                    </Field>
                    <Stack direction="row" gap="sm">
                      <Field label="Width">
                        <NumberField value={selected.width} min={40} max={640} scrubLabel="W" unit="px" onValueChange={(width) => width != null && update({ width })} />
                      </Field>
                      <Field label="Height">
                        <NumberField value={selected.height} min={40} max={640} scrubLabel="H" unit="px" onValueChange={(height) => height != null && update({ height })} />
                      </Field>
                    </Stack>
                    <Field label="Tone">
                      <Select options={TONES} value={selected.tone} onValueChange={(tone) => update({ tone: tone as ArtboardTone })} />
                    </Field>
                    <Checkbox label="Visible" checked={selected.visible} onCheckedChange={(visible) => update({ visible })} />
                    <Field label="Notes">
                      <TextArea value={selected.notes} onChange={(event) => update({ notes: event.target.value })} />
                    </Field>
                    <Button variant="horizontal" size="sm" icon="x" palette="danger" onClick={() => setConfirmDelete(true)}>
                      Delete frame
                    </Button>
                  </>
                )}
              </Stack>
            </Surface>
          </Stack>
          <Dialog
            open={confirmDelete}
            onClose={() => setConfirmDelete(false)}
            title={`Delete ${selected?.name ?? 'this frame'}?`}
            actions={
              <>
                <Button size="sm" onClick={() => setConfirmDelete(false)}>
                  Keep it
                </Button>
                <Button size="sm" palette="danger" active onClick={remove}>
                  Delete
                </Button>
              </>
            }
          >
            <Text variant="bodySmall" className="text-chrome-text-secondary">
              It is removed from the canvas.
            </Text>
          </Dialog>
        </Canvas>
      }
    />
  );
}

const meta = {
  title: 'Playground/Inspector',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The 1.0 acceptance test. It is built from Gestral exports and layout primitives only, with no
 * colour literals and no one-off CSS, and the play test drives it end to end: pick a layer, edit
 * the inspector, delete.
 *
 * Gaps this build found, to settle before 1.0 rather than work around:
 * - `LayerList` takes `href` links, not a selected id and `onSelect`, so the layers here are
 *   `Button`s.
 * - `Artboard` has no `width` or `height`, so the size goes in through `style`.
 * - `Shell` has no right-hand rail, so the inspector sits inside the canvas.
 */
export const Inspector: Story = {
  render: () => <Playground />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    // Picking a layer shows its values in the inspector.
    await userEvent.click(page.getByRole('button', { name: 'Sign up' }));
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Sign up');
    await expect(page.getByRole('textbox', { name: 'Width' })).toHaveValue('280');

    // Editing a value moves the artboard, which reads the same state.
    await userEvent.click(page.getByRole('textbox', { name: 'Width' }));
    await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}');
    await waitFor(() => expect(page.getByText('290 × 240')).toBeInTheDocument());

    // Renaming updates the layer list and the frame label.
    const name = page.getByRole('textbox', { name: 'Name' });
    await userEvent.clear(name);
    await userEvent.type(name, 'Join');
    await expect(page.getByRole('button', { name: 'Join' })).toBeInTheDocument();

    // Hiding removes the artboard from the canvas but keeps the layer.
    await userEvent.click(page.getByRole('checkbox', { name: 'Visible' }));
    await waitFor(() => expect(page.queryByText('290 × 240')).not.toBeInTheDocument());
    await expect(page.getByRole('button', { name: 'Join' })).toBeInTheDocument();

    // Deleting asks first, then removes the layer.
    await userEvent.click(page.getByRole('button', { name: 'Delete frame' }));
    await userEvent.click(await body.findByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(page.queryByRole('button', { name: 'Join' })).not.toBeInTheDocument());
    await expect(page.getByText('Select a layer to edit it.')).toBeInTheDocument();
  },
};
