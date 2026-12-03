/**
 * Prefixo do site. Vazio no domínio próprio (Vercel) e "/up-fitness-site" no
 * GitHub Pages, onde o site mora numa subpasta.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Caminho de um arquivo de `public/`, já com o prefixo do ambiente. */
export function asset(path: string): string {
  return `${basePath}${path}`;
}
