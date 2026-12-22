import { useEffect, useRef } from 'react';

export function join(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * For a row of steps that scrolls sideways on a narrow screen: brings the current step
 * (`aria-current="step"`) to the middle of the row when the row is first shown and when another
 * step becomes current. It does nothing while the row fits, and it never moves the page.
 */
export function useCurrentStepInView<T extends HTMLElement>() {
  const row = useRef<T>(null);
  const last = useRef<Element | null>(null);
  useEffect(() => {
    const el = row.current;
    const current = el?.querySelector('[aria-current="step"]') ?? null;
    // A hidden row has no width yet: wait for the render that shows it.
    if (!el || !current || current === last.current || el.clientWidth === 0) return;
    last.current = current;
    if (el.scrollWidth <= el.clientWidth) return;
    const box = el.getBoundingClientRect();
    const step = current.getBoundingClientRect();
    el.scrollLeft += step.left - box.left - (box.width - step.width) / 2;
  });
  return row;
}
