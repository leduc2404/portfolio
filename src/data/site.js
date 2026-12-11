// Canonical site facts shared by the app, SSR prerenderer and SEO checks.
export const site = {
  url: 'https://leducisme.cv',
  name: 'Lê Đức',
  mail: 'contact@lduc.dev',
  github: 'https://github.com/leduc2404',
  githubHandle: 'leduc2404',
  coordinates: '16.0544° N, 108.2022° E',
  updated: '2026-12-11',
  ogSize: { width: 1200, height: 630 },
};

export const localeFor = {
  vi: 'vi_VN',
  en: 'en_US',
};

export const alternateLocaleFor = {
  vi: 'en_US',
  en: 'vi_VN',
};

export const absoluteUrl = (path = '/') =>
  /^https?:\/\//.test(path) ? path : `${site.url}${path.startsWith('/') ? path : `/${path}`}`;

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.mail}`,
  jobTitle: 'Fintech student and automation developer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Da Nang',
    addressCountry: 'VN',
  },
  sameAs: [site.github],
};

export function cvJsonLd(lang) {
  const path = `/${lang}/cv`;

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: lang === 'vi' ? 'Hồ sơ kỹ thuật & CV — Lê Đức' : 'Engineering Dossier & CV — Lê Đức',
    url: absoluteUrl(path),
    inLanguage: lang,
    dateModified: site.updated,
    mainEntity: {
      '@type': 'Person',
      name: site.name,
      url: site.url,
      email: `mailto:${site.mail}`,
      jobTitle: 'Fintech student and automation developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Da Nang',
        addressCountry: 'VN',
      },
      sameAs: [site.github],
    },
  };
}

export function caseJsonLd(project, lang) {
  const path = `/${lang}/work/${project.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: project.title,
    description: project.summary[lang],
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: lang,
    image: absoluteUrl(`/og/${project.slug}.png`),
    dateModified: site.updated,
    articleSection: project.category[lang],
    about: project.stack,
    author: {
      '@type': 'Person',
      name: site.name,
      url: site.url,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
    },
  };
}
