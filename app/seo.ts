import type { Metadata } from 'next';

export const siteUrl = 'https://ambrosstudio.com';
export const logoUrl = `${siteUrl}/assets/ambros-logo.png`;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl).href;
  const image = {
    url: logoUrl,
    width: 1024,
    height: 341,
    alt: 'Ambros Studio - Crafted with Purpose',
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Ambros Studio',
      locale: 'en_IN',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
