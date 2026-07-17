import { SITE_URL } from '@/constants';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
}

/**
 * Renders document metadata. React 19 automatically hoists <title> and <meta>
 * tags rendered anywhere in the tree into <head>, so this stays declarative.
 */
export function Seo({ title, description, path = '/' }: SeoProps) {
  const url = `${SITE_URL}${path}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
}
