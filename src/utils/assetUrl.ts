/**
 * Resolves a public/ asset path safely under both root domains and GitHub Pages subpaths.
 */
export function resolvePublicAsset(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}
