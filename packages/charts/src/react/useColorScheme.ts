'use client';

import { useSyncExternalStore } from 'react';
import type { ChartMode } from '../index';

const QUERY = '(prefers-color-scheme: dark)';

/** Same precedence as the GDS CSS: `data-theme` on <html> wins, then the OS preference. */
function read(): ChartMode {
  const forced = document.documentElement.dataset.theme;
  if (forced === 'dark' || forced === 'light') return forced;
  return window.matchMedia?.(QUERY).matches ? 'dark' : 'light';
}

function subscribe(onChange: () => void): () => void {
  const mql = window.matchMedia?.(QUERY);
  mql?.addEventListener('change', onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => {
    mql?.removeEventListener('change', onChange);
    observer.disconnect();
  };
}

/** The colour mode charts must draw in. Charts are SVG with inline colours, so they can't read CSS variables. */
export function useColorScheme(): ChartMode {
  return useSyncExternalStore(subscribe, read, () => 'light');
}
