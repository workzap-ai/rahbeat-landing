/** Public files live under a sub-path on GitHub Pages; plain `src` strings need it added. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
