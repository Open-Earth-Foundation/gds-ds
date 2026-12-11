import type { Meta, StoryObj } from '@storybook/react-vite';
import { Citation } from './Citation';

// Story text follows the toolbar's Language switch (docs/component-conventions.md).
type Locale = 'en' | 'de' | 'es' | 'fr' | 'pt';
const locale = (globals: Record<string, unknown>) => (globals.locale ?? 'en') as Locale;

/** How each language writes a page or a range. English is the component's default. */
const pagesIn: Record<Locale, (page?: number | null, end?: number | null) => string | undefined> = {
  en: () => undefined,
  de: (p, e) => (p == null ? undefined : e != null && e !== p ? `S. ${p}–${e}` : `S. ${p}`),
  es: (p, e) => (p == null ? undefined : e != null && e !== p ? `págs. ${p}–${e}` : `pág. ${p}`),
  fr: () => undefined,
  pt: () => undefined,
};

const meta = {
  title: 'Core/Citation',
  component: Citation,
  args: { label: 'Climate Action Plan 2020', page: 12, pageEnd: 14 },
  // Document names stay as written; only the page format follows the language.
  render: (args, { globals }) => (
    <Citation {...args} pages={pagesIn[locale(globals)](args.page, args.pageEnd)} />
  ),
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
