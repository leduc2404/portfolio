import { workBySlug } from './work.js';

export const relatedSlugs = {
  keepframe: ['lumen-reader', 'video-automation'],
  'binance-square': ['video-automation', 'keepframe'],
  'video-automation': ['keepframe', 'binance-square'],
  'lumen-reader': ['keepframe', 'quitz'],
  'bds-phamland': ['lumen-reader', 'binance-square'],
  quitz: ['lumen-reader', 'keepframe'],
};

export const relatedWork = (slug) =>
  (relatedSlugs[slug] ?? []).map((relatedSlug) => workBySlug(relatedSlug)).filter(Boolean);
