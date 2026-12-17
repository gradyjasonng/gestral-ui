/**
 * The hover and pressed states shared by `Checkbox` and `Radio`. They key off the surrounding
 * label (a `group`), so pointing at or pressing the label text changes the box too. A disabled
 * choice does not react.
 */
export const choiceBoxStates = [
  // Unchecked: hover hints at the accent, pressing previews the checked fill.
  'group-not-data-disabled:group-hover:border-accent-text group-not-data-disabled:group-hover:bg-chrome-surface-hover',
  'group-not-data-disabled:group-active:border-accent-text group-not-data-disabled:group-active:bg-accent-subtle',
  // Checked: hover and press shift the fill one step.
  'data-checked:group-not-data-disabled:group-hover:bg-accent-active data-checked:group-not-data-disabled:group-active:bg-accent-active',
  'data-indeterminate:group-not-data-disabled:group-hover:bg-accent-active data-indeterminate:group-not-data-disabled:group-active:bg-accent-active',
].join(' ');
