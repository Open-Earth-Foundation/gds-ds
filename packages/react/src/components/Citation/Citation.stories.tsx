import type { Meta, StoryObj } from '@storybook/react-vite';
import { Citation } from './Citation';

const meta = {
  title: 'Core/Citation',
  component: Citation,
  args: { label: 'Climate Action Plan 2020', page: 12, pageEnd: 14 },
} satisfies Meta<typeof Citation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PageRange: Story = {};
export const SinglePage: Story = { args: { page: 31, pageEnd: undefined } };
export const NoPage: Story = {
  args: { label: 'Census 2022', page: undefined, pageEnd: undefined },
};
export const Link: Story = { args: { href: '#page=12' } };
export const Button: Story = { args: { onClick: () => {} } };
export const LongLabel: Story = {
  args: {
    label: 'Heat vulnerability survey results, all districts, final version with annexes',
    page: 4,
    pageEnd: undefined,
  },
};
export const Translated: Story = { args: { pages: 'S. 12–14' } };
