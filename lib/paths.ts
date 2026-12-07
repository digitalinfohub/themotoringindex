/**
 * The base path is injected at build time by the GitHub Pages workflow.
 * It is empty for local development and custom-domain deployments.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${basePath}${path}`;
}
