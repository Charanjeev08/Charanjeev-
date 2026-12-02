import { SITE } from './site';

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.personName,
    url: SITE.url,
    ...(SITE.jobTitle ? { jobTitle: SITE.jobTitle } : {}),
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    worksFor: { '@type': 'Organization', name: SITE.worksFor },
    alumniOf: { '@type': 'CollegeOrUniversity', name: SITE.alumniOf },
    homeLocation: { '@type': 'Place', name: SITE.homeLocation },
    knowsAbout: ['Meta Ads', 'Facebook advertising', 'Instagram advertising', 'Performance marketing', 'Social media marketing', 'Email marketing', 'Conversion rate optimization'],
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    inLanguage: SITE.locale,
    publisher: { '@id': PERSON_ID },
  };
}

export function webPageSchema(opts: { url: string; title: string; description: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
  };
}

/** Wraps nodes in one @graph so every page shares the same Person and WebSite. */
export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': [personSchema(), websiteSchema(), ...nodes] };
}

/** FAQPage from visible question/answer pairs. Answers are plain text (HTML stripped). */
export function faqSchema(url: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

export function breadcrumbSchema(url: string, items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function articleSchema(opts: { url: string; headline: string; description: string; datePublished: string; image?: string; section?: string }) {
  return {
    '@type': 'Article',
    '@id': `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    mainEntityOfPage: { '@id': `${opts.url}#webpage` },
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.section ? { articleSection: opts.section } : {}),
    inLanguage: SITE.locale,
  };
}
