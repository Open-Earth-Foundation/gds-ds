import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { Button } from '../Button/Button';
import { Tag } from '../Tag/Tag';
import { Banner } from './Banner';

const meta = {
  title: 'Core/Banner',
  component: Banner,
  args: {
    title: 'Working',
    meta: 'Today · Residential buildings · Natural gas',
    description: 'Report 2027 keeps using the 12 May version',
    variant: 'default',
    size: 'regular',
    on: 'default',
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'subtle'] },
    size: { control: 'select', options: ['regular', 'small'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    tag: { control: false },
    action: { control: false },
  },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--gds-space-gap-lg)',
};
const inverse: CSSProperties = {
  ...stack,
  padding: 'var(--gds-space-inset-xl)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/*
 * What goes into a banner takes the banner's own ground, not the page's.
 * The default banner on the default layer is a dark panel, so its tag is on="inverse".
 */
const dark = (variant: 'default' | 'subtle', on: 'default' | 'inverse') =>
  (variant === 'default') === (on === 'default');

function slots(
  variant: 'default' | 'subtle',
  size: 'regular' | 'small',
  on: 'default' | 'inverse',
): { tag: ReactNode; action: ReactNode } {
  const ground = dark(variant, on) ? 'inverse' : 'default';
  const buttonSize = size === 'small' ? 'sm' : 'md';
  return {
    tag: (
      <Tag variant="solid" on={ground}>
        1 change
      </Tag>
    ),
    action:
      variant === 'default' ? (
        <Button variant="action" size={buttonSize} arrow="right">
          Make ready for Report
        </Button>
      ) : (
        <Button variant="secondary" size={buttonSize} on={ground} arrow="right">
          Make ready for Report
        </Button>
      ),
  };
}

/** The strong banner: it floats over the page. Tag, one meta line, one description, one action button. */
export const Default: Story = { args: { ...slots('default', 'regular', 'default') } };

/** Small, for a card or a pane. The button is the small one. */
export const Small: Story = { args: { size: 'small', ...slots('default', 'small', 'default') } };

/** Subtle sits in the content: a quiet surface, a thin border, no shadow, a secondary button. */
export const Subtle: Story = {
  args: { variant: 'subtle', ...slots('subtle', 'regular', 'default') },
};

export const SubtleSmall: Story = {
  args: { variant: 'subtle', size: 'small', ...slots('subtle', 'small', 'default') },
};

/** On a dark panel the default banner turns light and the subtle one turns translucent. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <Banner {...args} {...slots('default', 'regular', 'inverse')} />
      <Banner {...args} size="small" {...slots('default', 'small', 'inverse')} />
      <Banner {...args} variant="subtle" {...slots('subtle', 'regular', 'inverse')} />
      <Banner {...args} variant="subtle" size="small" {...slots('subtle', 'small', 'inverse')} />
    </div>
  ),
};

/** `on="inverse"` is also the banner for a tool's coloured ground. */
export const OnToolGround: Story = {
  args: { on: 'inverse', size: 'small' },
  render: (args) => (
    <div style={stack}>
      {tools.map((tool) => (
        <div
          key={tool}
          data-gds-tool={tool}
          style={{
            ...stack,
            padding: 'var(--gds-space-inset-lg)',
            borderRadius: 'var(--gds-radius-container)',
            background: 'var(--gds-color-surface-tool-base)',
          }}
        >
          <Banner
            {...args}
            variant="subtle"
            title={toolNames[tool]}
            {...slots('subtle', 'small', 'inverse')}
          />
        </div>
      ))}
    </div>
  ),
};

/** Every part but the title is optional. A part shows when its content is given. */
export const Parts: Story = {
  render: (args) => (
    <div style={stack}>
      <Banner {...args} variant="subtle" meta={undefined} description={undefined} />
      <Banner {...args} variant="subtle" description={undefined} />
      <Banner {...args} variant="subtle" meta={undefined} />
      <Banner
        {...args}
        variant="subtle"
        meta={undefined}
        description={undefined}
        {...slots('subtle', 'regular', 'default')}
      />
    </div>
  ),
};

/** Key words in the title go in `<mark>`. They turn yellow on the dark grounds. */
export const HighlightInTitle: Story = {
  args: {
    title: (
      <>
        <mark>1 change</mark> since the last report
      </>
    ),
    meta: undefined,
    ...slots('default', 'regular', 'default'),
    tag: undefined,
  },
};

/** In a narrow pane the action goes under the text. */
export const Narrow: Story = {
  args: { size: 'small', ...slots('default', 'small', 'default') },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-dialog-md)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
};
