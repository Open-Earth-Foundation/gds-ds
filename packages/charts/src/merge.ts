// Internal, not exported from the package.
type Plain = Record<string, unknown>;

const isPlain = (v: unknown): v is Plain =>
  typeof v === 'object' &&
  v !== null &&
  !Array.isArray(v) &&
  Object.getPrototypeOf(v) === Object.prototype;

/** Deep merge for plain option objects. Arrays and functions are replaced, never merged. */
export function merge<T extends object>(base: T, over: object): T {
  const out: Plain = { ...(base as Plain) };
  for (const [key, value] of Object.entries(over)) {
    const current = out[key];
    out[key] = isPlain(current) && isPlain(value) ? merge(current, value) : value;
  }
  return out as T;
}
