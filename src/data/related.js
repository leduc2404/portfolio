import { workBySlug } from './work.js';

export const relatedSlugs = {
  'binance-square': ['video-automation', 'bds-phamland'],
  'video-automation': ['binance-square', 'lumen-reader'],
  'lumen-reader': ['quitz', 'bds-phamland'],
  'bds-phamland': ['lumen-reader', 'binance-square'],
  quitz: ['lumen-reader', 'bds-phamland'],
};

export const relatedWork = (slug) =>
  (relatedSlugs[slug] ?? []).map((relatedSlug) => workBySlug(relatedSlug)).filter(Boolean);
