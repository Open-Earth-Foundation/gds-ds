import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from './Drawer';
import { Button } from '../Button/Button';

function Contents({ side }: { side?: 'start' | 'end' }) {
  return (
    <Drawer.Root side={side}>
      <Drawer.Trigger render={<Button variant="secondary" />}>Contents</Drawer.Trigger>
      <Drawer.Popup
        title="CRVA contents"
        description="Jump to any part"
        footer={<Drawer.Close render={<Button variant="secondary" />}>Done</Drawer.Close>}
      >
        <a href="#a">Part A: city context</a>
      </Drawer.Popup>
    </Drawer.Root>
  );
}

describe('Drawer', () => {
  it('opens from the trigger, names itself, and closes from the footer', async () => {
    render(<Contents />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Contents' }));
    const drawer = screen.getByRole('dialog', { name: 'CRVA contents' });
    expect(drawer).toHaveAccessibleDescription('Jump to any part');
    expect(screen.getByRole('link', { name: 'Part A: city context' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes with Escape and with the close button', async () => {
    render(<Contents />);
    await userEvent.click(screen.getByRole('button', { name: 'Contents' }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(screen.getByRole('button', { name: 'Contents' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('opens from the side given, end by default', async () => {
    const { unmount } = render(<Contents />);
    await userEvent.click(screen.getByRole('button', { name: 'Contents' }));
    expect(screen.getByRole('dialog')).toHaveAttribute('data-side', 'end');
    unmount();
    render(<Contents side="start" />);
    await userEvent.click(screen.getByRole('button', { name: 'Contents' }));
    expect(screen.getByRole('dialog')).toHaveAttribute('data-side', 'start');
  });

  it('takes a translated close label', async () => {
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Popup title="Inhalt" closeLabel="Schließen" />
      </Drawer.Root>,
    );
    expect(await screen.findByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('says its layer on the panel and on the close button, default unless told', async () => {
    const { unmount } = render(
      <Drawer.Root defaultOpen>
        <Drawer.Popup title="Contents" />
      </Drawer.Root>,
    );
    expect(await screen.findByRole('dialog')).toHaveAttribute('data-on', 'default');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-on', 'default');
    unmount();
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Popup title="Contents" on="inverse" />
      </Drawer.Root>,
    );
    expect(await screen.findByRole('dialog')).toHaveAttribute('data-on', 'inverse');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-on', 'inverse');
  });

  it('leaves the corner close button out with hideClose', async () => {
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Popup title="Contents" hideClose />
      </Drawer.Root>,
    );
    await screen.findByRole('dialog');
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });
});
