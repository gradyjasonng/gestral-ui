import { Fragment } from 'react';
import { Text, Grid, Stack } from '@primitives';
import { Tag } from '@components/Tag/Tag';

/** One row of a `MetaList`: a key and one or more values. */
export interface MetaEntry {
  key: string;
  value: string | string[];
}

/** Props for `MetaList`. */
export interface MetaListProps {
  /** The rows, in order. A row with several values shows each as a tag. */
  meta: MetaEntry[];
  className?: string;
}

/**
 * A `key: value` definition list laid out in two columns — the label on the
 * left, the value on the right as plain text (or, for a list
 * value, a wrapping cluster of `inset` `Tag`s). The metadata block used in
 * a rail's "Info" section, e.g. a post's published date, reading time, and
 * tags. Styled after a Figma properties panel.
 */
export function MetaList({ meta, className }: MetaListProps) {
  return (
    <Grid
      as="dl"
      columns="grid-cols-[auto_1fr]"
      gap="md"
      padding="sm-squish"
      align="center"
      className={className}
    >
      {meta.map(({ key, value }) => (
        <Fragment key={key}>
          <Text variant="caption" as="dt" className="text-chrome-text-secondary">
            {key}
          </Text>
          {Array.isArray(value) ? (
            <Stack as="dd" direction="row" wrap gap="xs" className="min-w-0">
              {value.map((tag) => (
                <Tag key={tag} variant="inset" as="span" className="lowercase">
                  {tag}
                </Tag>
              ))}
            </Stack>
          ) : (
            <Text variant="caption" as="dd" className="min-w-0 text-chrome-text-primary">
              {value}
            </Text>
          )}
        </Fragment>
      ))}
    </Grid>
  );
}
