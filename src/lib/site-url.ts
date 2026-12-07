/**
 * Endereço oficial do site, usado na URL canônica, no robots.txt e no sitemap.
 * NEXT_PUBLIC_SITE_URL já existe na Vercel apontando para o domínio .vercel.app,
 * que não é o endereço do negócio — por isso a variável própria.
 */
export const siteUrl = process.env.NEXT_PUBLIC_CANONICAL_URL ?? "https://upfitnessacademias.com.br/";
