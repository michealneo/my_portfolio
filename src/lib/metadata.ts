import { Metadata } from 'next';

export const defaultKeywords = [
  'Digital Content Creator',
  'Social Media Manager',
  'Video Production',
  'Meta Advertising',
  'Meta Pixel Setup',
  'Click-to-WhatsApp Funnels',
  'Canva Templates',
  'CapCut Video Editing',
  'Leonardo AI Assets',
  'YouTube Channel Scaling',
  'Amos Friday Ogbonna',
  'Amos Ogbonna',
  'Python Video Automation',
  'Digital Content Strategy',
  'Audience Growth Systems',
];

export interface PageMetadataConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
  twitter?: {
    title?: string;
    description?: string;
    images?: string[];
  };
}

export function generatePageMetadata({
  title,
  description,
  keywords = [],
  canonical,
  openGraph,
  twitter,
}: PageMetadataConfig): Metadata {
  const allKeywords = [...defaultKeywords, ...keywords];

  const ogTitle = openGraph?.title || title;
  const ogDescription = openGraph?.description || description;
  const twitterTitle = twitter?.title || title;
  const twitterDescription = twitter?.description || description;

  const defaultUrl = 'https://amos-friday-ogbonna.vercel.app';

  return {
    title,
    description,
    keywords: allKeywords,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical || defaultUrl,
      siteName: 'Amos Friday Ogbonna — Digital Content & Performance Growth',
      images: openGraph?.images || [
        {
          url: `${defaultUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Amos Friday Ogbonna — Digital Content & Performance Growth',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle,
      description: twitterDescription,
      images: twitter?.images || [`${defaultUrl}/og-image.png`],
    },
    alternates: {
      canonical: canonical || defaultUrl,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
