import { useEffect } from 'react';
import {
  absoluteUrl,
  alternateLocaleFor,
  localeFor,
  site,
} from '../data/site';

function ensureMeta(attribute, key) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  return tag;
}

function setMeta(attribute, key, value) {
  if (value == null) return;
  ensureMeta(attribute, key).setAttribute('content', value);
}

function ensureLink(rel, hreflang) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector(selector);

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }

  return link;
}

function setJsonLd(serializedJsonLd) {
  if (!serializedJsonLd) return;

  let script = document.head.querySelector('script#page-jsonld');

  if (!script) {
    script = document.createElement('script');
    script.id = 'page-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = serializedJsonLd;
}

export function useMeta({
  title,
  description,
  path,
  lang,
  type = 'website',
  image = '/og/home.png',
  imageAlt,
  jsonLd,
  noindex = false,
}) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';
  const basePath = path.replace(/^\/(vi|en)(?=\/|$)/, '');
  const vietnameseUrl = absoluteUrl(`/vi${basePath}`);
  const englishUrl = absoluteUrl(`/en${basePath}`);
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const locale = localeFor[lang] || localeFor.vi;
  const alternateLocale = alternateLocaleFor[lang] || alternateLocaleFor.vi;

  useEffect(() => {
    if (title) document.title = title;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', 'leducisme.cv');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:width', String(site.ogSize.width));
    setMeta('property', 'og:image:height', String(site.ogSize.height));
    setMeta('property', 'og:image:type', 'image/png');
    setMeta('property', 'og:image:alt', imageAlt || title);
    setMeta('property', 'og:locale', locale);
    setMeta('property', 'og:locale:alternate', alternateLocale);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:image:alt', imageAlt || title);

    ensureLink('canonical').setAttribute('href', canonical);
    ensureLink('alternate', 'vi').setAttribute('href', vietnameseUrl);
    ensureLink('alternate', 'en').setAttribute('href', englishUrl);
    ensureLink('alternate', 'x-default').setAttribute('href', vietnameseUrl);

    setJsonLd(serializedJsonLd);
  }, [
    title,
    description,
    canonical,
    imageUrl,
    imageAlt,
    type,
    locale,
    alternateLocale,
    vietnameseUrl,
    englishUrl,
    serializedJsonLd,
    noindex,
  ]);
}
