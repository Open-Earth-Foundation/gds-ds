import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Backdrop } from './Backdrop';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';

const stage: CSSProperties = {
  position: 'relative',
  isolation: 'isolate',
  width: 'min(100%, var(--gds-size-layout-content-max))',
  aspectRatio: '16 / 9',
  display: 'grid',
  placeContent: 'center',
  justifyItems: 'center',
  gap: 'var(--gds-space-gap-lg)',
  overflow: 'hidden',
  background: 'var(--gds-color-surface-page)',
};
const title: CSSProperties = {
  margin: 0,
  font: 'var(--gds-type-display-xl)',
  letterSpacing: 'var(--gds-type-display-xl-letter-spacing)',
  color: 'var(--gds-color-text-heading)',
  textAlign: 'center',
};

const meta = {
  title: 'Shell/Backdrop',
  component: Backdrop.Root,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Backdrop.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The brand's landing page: a navy halo, a yellow glow and green rings behind the content. */
export const Landing: Story = {
  render: () => (
    <div style={stage}>
      <Backdrop.Root>
        <Backdrop.Halo tone="navy" x="78%" y="42%" />
        <Backdrop.Glow tone="yellow" x="22%" y="62%" />
        <Backdrop.Rings tone="green" x="4%" y="92%" />
      </Backdrop.Root>
      <h1 style={title}>
        What is on your climate
        <br />
        agenda today?
      </h1>
      <Card
        title="Ask anything: cases, guides, research and tools"
        style={{ width: 'var(--gds-size-reading-width)', maxWidth: '100%' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button variant="strong">Sharpen your focus</Button>
          <Button>Ask</Button>
        </div>
      </Card>
    </div>
  ),
};
/** The three shapes on their own, each in a core colour. */
export const Shapes: Story = {
  render: () => (
    <div style={stage}>
      <Backdrop.Root>
        <Backdrop.Halo
          tone="blue"
          x="20%"
          y="40%"
          size="calc(var(--gds-size-layout-content-max) / 4)"
        />
        <Backdrop.Glow tone="lime" x="52%" y="45%" />
        <Backdrop.Rings
          tone="green"
          x="82%"
          y="50%"
          size="calc(var(--gds-size-layout-content-max) / 5)"
        />
      </Backdrop.Root>
    </div>
  ),
};
