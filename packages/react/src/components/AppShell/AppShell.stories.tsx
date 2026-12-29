import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { AppShell } from './AppShell';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Checkbox } from '../Checkbox/Checkbox';
import { Footer } from '../Footer/Footer';
import { KeyFigure } from '../KeyFigure/KeyFigure';
import { PageHeader } from '../PageHeader/PageHeader';
import { Steps } from '../Steps/Steps';
import { Tag } from '../Tag/Tag';
import { TextField } from '../TextField/TextField';
import { ToolSwitcher } from '../ToolSwitcher/ToolSwitcher';
import { TopBar } from '../TopBar/TopBar';

const account = { name: 'Elena Vidal', initials: 'EV' };
const steps = ['Overview', 'Stationary energy', 'Transportation', 'Waste', 'IPPU', 'AFOLU'];
const footerLinks = [
  { label: 'Contact', href: '#contact' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'About', href: '#about' },
];
const copyright =
  '© 2026 Digital Service. All rights reserved.\nA service of Global Covenant of Mayors, supported by C40 Cities Climate Leadership Group.';

const figures = (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
      gap: 'var(--gds-space-gap-md)',
    }}
  >
    <Card>
      <KeyFigure label="Total emissions" value="1,478,000" unit="tCO₂e" />
    </Card>
    <Card>
      <KeyFigure label="Per person" value="4.3" unit="tCO₂e" />
    </Card>
    <Card>
      <KeyFigure label="Energy use" value="21,500" unit="TJ" />
    </Card>
  </div>
);

/** A page of a tool as Figma draws it: top bar, steps, pane, footer. */
function Page({
  tool,
  current = 0,
  sheen,
  children,
}: {
  tool: Tool;
  current?: number;
  sheen?: boolean;
  children?: ReactNode;
}) {
  return (
    <AppShell.Root data-gds-tool={tool} sheen={sheen}>
      <AppShell.Top>
        <TopBar
          tool={tool}
          homeHref="#home"
          context={<TopBar.Context city="Riverton" line1="Meridia" line2="3 inventories" />}
          toolSwitcher={<ToolSwitcher tool={tool} />}
          account={account}
        />
        <Steps aria-label={`${toolNames[tool]} steps`}>
          {steps.map((label, index) => (
            <Steps.Step
              key={label}
              href={`#${label}`}
              current={index === current}
              status={index === 0 ? '3 inventories' : undefined}
              progress={index === 0 ? undefined : index < 3 ? 'complete' : 'not-started'}
            >
              {label}
            </Steps.Step>
          ))}
        </Steps>
      </AppShell.Top>
      <AppShell.Main
        joins={current === 0 ? 'start' : current === steps.length - 1 ? 'end' : undefined}
      >
        <PageHeader
          context="Your report 2027"
          title="Riverton, Meridia"
          description="Your city's emission inventories live here."
          status={
            <>
              <Tag variant="dashed">Working</Tag>1 change since the 12 May version
            </>
          }
          actions={<Button arrow="right">Continue report</Button>}
        />
        {children ?? figures}
      </AppShell.Main>
      <Footer links={footerLinks} copyright={copyright} />
    </AppShell.Root>
  );
}

const meta = {
  title: 'Shell/App shell',
  component: AppShell.Root,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppShell.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** TopBar, ToolSwitcher, Steps, PageHeader, a pane with content and Footer. The first step is current, so the pane joins it at the start. */
export const Default: Story = { render: () => <Page tool="inventory" /> };

/** A step in the middle is current: the pane keeps both top corners round. */
export const CurrentInTheMiddle: Story = { render: () => <Page tool="report" current={2} /> };

/** The last step is current: the pane joins it at the end. */
export const CurrentAtTheEnd: Story = {
  render: () => <Page tool="monitor" current={steps.length - 1} />,
};

/** `sheen`: the soft light of the final screens over the tool ground. Off by default: white text in the light corner is below 4.5:1 on most tools. */
export const WithSheen: Story = { render: () => <Page tool="report" sheen /> };

/** The shell follows the tool of `data-gds-tool`. One page per tool. */
export const AcrossTools: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-lg)' }}>
      {tools.map((tool, index) => (
        <Page key={tool} tool={tool} current={index % steps.length}>
          <Card title={toolNames[tool]}>
            The pane and what is in it stay the same in every tool.
          </Card>
        </Page>
      ))}
    </div>
  ),
};

/** The service's own page: no steps, the public bar. */
export const WithoutSteps: Story = {
  render: () => (
    <AppShell.Root data-gds-tool="digital-service" style={{ minHeight: '100vh' }}>
      <AppShell.Top>
        <TopBar
          type="digital-service"
          homeHref="#home"
          links={[
            { label: 'Cities', href: '#cities' },
            { label: 'Contact', href: '#contact' },
          ]}
          signIn={
            <Button variant="secondary" on="inverse">
              Sign in
            </Button>
          }
        />
      </AppShell.Top>
      <AppShell.Main>
        <PageHeader title="Cities" description="Every city that reports through the service." />
        <AppShell.Empty title="Nothing here yet">
          <p>The pane holds the page. The shell owns the ground, the top region and the footer.</p>
        </AppShell.Empty>
      </AppShell.Main>
      <Footer links={footerLinks} copyright={copyright} />
    </AppShell.Root>
  ),
};

/**
 * Not in Figma: 1508's pages have no side navigation. The 0.1 parts still work: the deprecated
 * `AppShell.TopBar`, `SideNav`, `Breadcrumb` and `AppShell.PageHeader`.
 */
export const WithSideNav: Story = {
  render: () => (
    <AppShell.Root data-gds-tool="monitor" style={{ minHeight: '100vh' }}>
      <AppShell.TopBar
        brand="Digital Service"
        switcher={
          <Button variant="secondary" on="inverse" size="sm" dropdown>
            Salvador, BA
          </Button>
        }
        actions={
          <>
            <Button variant="tertiary" on="inverse" size="sm">
              Help
            </Button>
            <Button variant="tertiary" on="inverse" size="sm">
              CG
            </Button>
          </>
        }
      />
      <AppShell.SideNav>
        <AppShell.NavGroup>Journey</AppShell.NavGroup>
        <AppShell.NavItem href="#" step="1">
          Plan
        </AppShell.NavItem>
        <AppShell.NavItem href="#" step="2">
          Implement
        </AppShell.NavItem>
        <AppShell.NavItem href="#" current step="3">
          Monitor
        </AppShell.NavItem>
        <AppShell.NavItem href="#" step="4">
          Report
        </AppShell.NavItem>
        <AppShell.NavGroup>Data</AppShell.NavGroup>
        <AppShell.NavItem href="#">Inventories</AppShell.NavItem>
        <AppShell.NavItem href="#">Risk assessment</AppShell.NavItem>
        <AppShell.NavItem href="#">Settings</AppShell.NavItem>
      </AppShell.SideNav>
      <AppShell.Main>
        <AppShell.Breadcrumb
          items={[
            <a key="c" href="#">
              Salvador
            </a>,
            'Monitor',
          ]}
        />
        <AppShell.PageHeader
          title="Monitor"
          subtitle="How the 2024 commitments are going"
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button>Add update</Button>
            </>
          }
        />
        {figures}
        <Card
          eyebrow="Commitment"
          title="Renewable share of municipal electricity"
          actions={
            <Badge kind="warning" dot>
              Behind
            </Badge>
          }
        >
          Target 60 % by 2030; 34 % in 2024. The procurement action has not started.
        </Card>
      </AppShell.Main>
    </AppShell.Root>
  ),
};

/** A page with no shell parts but the ground: sign-in. */
export const Login: Story = {
  render: () => (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--gds-color-surface-default-subtle)',
        padding: 'var(--gds-space-inset-lg)',
      }}
    >
      <Card
        elevated
        style={{ width: 'min(100%, 24rem)' }}
        title="Sign in"
        eyebrow="Digital Service"
      >
        <form
          style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}
          onSubmit={(e) => e.preventDefault()}
        >
          <TextField label="Email" type="email" autoComplete="email" placeholder="you@city.gov" />
          <TextField label="Password" type="password" autoComplete="current-password" />
          <Checkbox>Keep me signed in on this device</Checkbox>
          <Button type="submit">Sign in</Button>
          <Button variant="tertiary" size="sm">
            Forgot your password?
          </Button>
        </form>
      </Card>
    </div>
  ),
};
