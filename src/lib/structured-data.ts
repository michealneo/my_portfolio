import React from 'react';

export interface StructuredDataProps {
  data: Record<string, unknown>;
}

export function StructuredData({ data }: StructuredDataProps): React.ReactElement {
  const jsonLd = JSON.stringify(data);

  return React.createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: jsonLd },
    suppressHydrationWarning: true,
  });
}

const defaultUrl = 'https://amos-friday-ogbonna.vercel.app';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${defaultUrl}/#organization`,
    name: 'Amos Friday Ogbonna',
    alternateName: 'Amos Friday Ogbonna - Digital Content & Performance Marketing',
    url: defaultUrl,
    logo: `${defaultUrl}/og-image.png`,
    description:
      'Digital content creator and social media manager helping brands scale with high-frequency short-form video and profitable Meta ad campaigns.',
    founder: {
      '@type': 'Person',
      '@id': `${defaultUrl}/#person`,
      name: 'Amos Friday Ogbonna',
      givenName: 'Amos',
      familyName: 'Ogbonna',
      jobTitle: 'Digital Content Creator & Social Media Manager',
      email: 'amosfridayogb@gmail.com',
      url: defaultUrl,
      image: `${defaultUrl}/og-image.png`,
      sameAs: [
        'https://www.linkedin.com/in/friday-ogbonna-amos-a62a5636b',
      ],
      knowsAbout: [
        'Social Media Growth',
        'Meta Advertising Campaigns',
        'High-Frequency Video Creation',
        'Python Automation',
        'Canva',
        'CapCut',
        'Leonardo AI',
        'YouTube Analytics',
        'Google Sheets Integration',
        'Conversion APIs',
        'Lead Generation',
        'Audiences & Retargeting',
      ],
      knowsLanguage: ['English'],
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'amosfridayogb@gmail.com',
        availableLanguage: ['English'],
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '2',
      bestRating: '5',
      worstRating: '1',
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NG',
    },
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Growth & Content Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Social Media Management',
            description: 'Scale audience size and engagement across platforms past 35k subscribers',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Meta Ad Campaigns',
            description: 'Facebook and Instagram ads with direct custom conversions and Click-to-WhatsApp',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'High-Frequency Video Creation',
            description: 'Production-ready short-form video sequences using optimized AI asset engines',
          },
        },
      ],
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${defaultUrl}/#website`,
    url: defaultUrl,
    name: 'Amos Friday Ogbonna',
    description:
      'Digital content creator and social media manager helping brands scale with high-frequency short-form video and profitable Meta ad campaigns.',
    publisher: {
      '@id': `${defaultUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${defaultUrl}/?s={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateServiceSchema(serviceType: 'growth' | 'ads' | 'video') {
  const services = {
    growth: {
      name: 'Social Media Growth & Management',
      description:
        'Scale cross-platform audiences with robust publishing schedules, thumbnail optimization, and peak metric tracking. Typical peak performance: 3M+ views weekly.',
      serviceType: 'Social Media Management',
      provider: { '@id': `${defaultUrl}/#organization` },
      areaServed: 'Worldwide',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'USD',
          price: 'Contact for quote',
        },
      },
    },
    ads: {
      name: 'Meta Advertising Campaigns',
      description:
        'Performant Facebook and Instagram ad funnels with direct Meta Pixel setup, custom conversions, and Click-to-WhatsApp logic to secure instant, high-intent client leads.',
      serviceType: 'Paid Media Marketing',
      provider: { '@id': `${defaultUrl}/#organization` },
      areaServed: 'Worldwide',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'USD',
          price: 'Contact for quote',
        },
      },
    },
    video: {
      name: 'High-Frequency Video Creation',
      description:
        'Streamline daily short-form video uploads using Leonardo AI, Canva, and CapCut. Automate post-production scripts to maintain absolute visual quality while reducing editing loops by 65%.',
      serviceType: 'Video Production',
      provider: { '@id': `${defaultUrl}/#organization` },
      areaServed: 'Worldwide',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'USD',
          price: 'Contact for quote',
        },
      },
    },
  };

  const service = services[serviceType as 'growth' | 'ads' | 'video'] || services.growth;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${defaultUrl}/#service-${serviceType}`,
    ...service,
  };
}

export interface FAQ {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export interface Testimonial {
  id: string;
  author: {
    name: string;
    role: string;
    company: string;
  };
  content: string;
  rating: 5;
  date: string;
  project?: string;
  verified: boolean;
}

export function generateReviewSchema(testimonial: Testimonial) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    '@id': `${defaultUrl}/#review-${testimonial.id}`,
    itemReviewed: {
      '@id': `${defaultUrl}/#organization`,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: testimonial.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: {
      '@type': 'Person',
      name: testimonial.author.name,
      jobTitle: testimonial.author.role,
      worksFor: {
        '@type': 'Organization',
        name: testimonial.author.company,
      },
    },
    reviewBody: testimonial.content,
    datePublished: testimonial.date,
  };
}

export interface Project {
  title: string;
  description: string;
  link?: string;
  tech: string[];
  category?: string;
}

export function generateProjectSchema(project: Project, index: number) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${defaultUrl}/#project-${index}`,
    name: project.title,
    description: project.description,
    url: project.link,
    creator: {
      '@id': `${defaultUrl}/#person`,
    },
    keywords: project.tech.join(', '),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface BlogPostSchema {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  image?: string;
  readingTime: string;
}

export function generateArticleSchema(post: BlogPostSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${defaultUrl}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.description,
    image: post.image || `${defaultUrl}/icon-512x512.png`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      '@id': `${defaultUrl}/#person`,
      name: post.author,
    },
    publisher: {
      '@id': `${defaultUrl}/#organization`,
    },
    articleSection: post.category,
    keywords: post.tags.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${defaultUrl}/blog/${post.slug}`,
    },
  };
}

export function generateBlogListingSchema(posts: BlogPostSchema[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${defaultUrl}/blog#blog`,
    name: 'Amos Friday Ogbonna — Performance Metrics & Video Production Insights',
    description: 'Insights on scaling digital audiences, optimizing Meta Pixel campaigns, and video production workflows',
    url: `${defaultUrl}/insights`,
    author: {
      '@id': `${defaultUrl}/#person`,
    },
    publisher: {
      '@id': `${defaultUrl}/#organization`,
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      '@id': `${defaultUrl}/blog/${post.slug}`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      author: {
        '@id': `${defaultUrl}/#person`,
      },
    })),
  };
}
