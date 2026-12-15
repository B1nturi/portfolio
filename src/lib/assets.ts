/** Resolves a public asset path against Vite's configured base URL, leaving external URLs untouched. */
export function resolveAssetUrl(path?: string): string | undefined {
  if (!path) return undefined;
  const trimmed = path.trim();
  if (!trimmed) return undefined;
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('/')) return trimmed;
  return `${import.meta.env.BASE_URL}${trimmed.replace(/^\.\//, '')}`;
}

