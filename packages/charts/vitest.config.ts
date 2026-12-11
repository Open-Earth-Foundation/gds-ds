import { defineConfig } from 'vitest/config';

// Node by default (theme and server-render tests); React DOM tests opt into jsdom per file
// with a `// @vitest-environment jsdom` comment.
export default defineConfig({
  test: { globals: true, include: ['src/**/*.test.{ts,tsx}'] },
});
