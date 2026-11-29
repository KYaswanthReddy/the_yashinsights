export interface SeoMetadata {
  title: string;
  description: string;
  url: string;
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

export function generateMetaTags(meta: SeoMetadata): string {
  return `
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}">
    <meta property="og:title" content="${meta.title}">
    <meta property="og:description" content="${meta.description}">
    <meta property="og:url" content="${meta.url}">
    <meta property="og:type" content="website">
    ${meta.ogImage ? `<meta property="og:image" content="${meta.ogImage}">` : ''}
    <meta name="twitter:card" content="${meta.twitterCard || 'summary_large_image'}">
  `.trim();
}
