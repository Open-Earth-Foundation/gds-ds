declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

// A file's text, for the review page that reads the 0.1.2 tokens (Vite's ?raw).
declare module '*?raw' {
  const text: string;
  export default text;
}
