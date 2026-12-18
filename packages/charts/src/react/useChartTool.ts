'use client';

import { useSyncExternalStore, type RefObject } from 'react';
import type { ChartTool } from '../index';

/** The tool of the nearest ancestor with `data-gds-tool`; none means the default tool. */
const read = (el: Element | null): ChartTool | undefined =>
  (el?.closest<HTMLElement>('[data-gds-tool]')?.dataset.gdsTool as ChartTool | undefined) ??
  undefined;

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-gds-tool'],
    subtree: true,
  });
  return () => observer.disconnect();
}

/**
 * The tool a chart sits in, the same way the GDS CSS decides it: the nearest `data-gds-tool`.
 * Charts are SVG with inline colours, so they cannot read the CSS variables of their tool.
 */
export function useChartTool(ref: RefObject<Element | null>): ChartTool | undefined {
  return useSyncExternalStore(
    subscribe,
    () => read(ref.current),
    () => undefined,
  );
}
