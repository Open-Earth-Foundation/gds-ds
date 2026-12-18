import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { Link } from '../Link/Link';
import { Footer } from './Footer';

/** The tool ground the footer sits on. */
function Ground({ children, tool }: { children: ReactNode; tool?: string }) {
  return (
    <div data-gds-tool={tool} style={{ background: 'var(--gds-color-surface-tool-base)' }}>
      {children}
    </div>
  );
}

const meta = {
  title: 'Shell/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  args: {
    links: [
      { label: 'Contact', href: '#contact' },
      { label: 'Methodology', href: '#methodology' },
      { label: 'About', href: '#about' },
    ],
    copyright:
      '© 2026 Digital Service. All rights reserved.\nA service of Global Covenant of Mayors, supported by C40 Cities Climate Leadership Group.',
  },
  render: (args) => (
    <Ground>
      <Footer {...args} />
    </Ground>
  ),
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** As Figma draws it: the logo, three links and the copyright line. */
export const Default: Story = {};

/** Only the brand. The navigation and the copyright line show when they are given. */
export const BrandOnly: Story = { args: { links: undefined, copyright: undefined } };

/** Your own links as `children`, here the `Link` component on its inverse layer. */
export const WithChildren: Story = {
  args: {
    links: undefined,
    children: (
      <>
        <Link variant="arrow" on="inverse" href="#contact">
          Contact
        </Link>
        <Link variant="arrow" on="inverse" href="#methodology">
          Methodology
        </Link>
      </>
    ),
  },
};

/** The footer reads the text colour of the tool ground, so it is the same on every tool. */
export const AcrossTools: Story = {
  render: (args) => (
    <div style={{ display: 'grid' }}>
      {tools.map((tool) => (
        <Ground key={tool} tool={tool}>
          <Footer {...args} />
        </Ground>
      ))}
    </div>
  ),
};
