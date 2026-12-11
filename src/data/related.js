import { workBySlug } from './work.js';

// Curated next reads. Keep two per case; edit this map when a project changes.
export const relatedSlugs = {
  'binance-square': ['orbit-okx', 'binance-profile-monitor'],
  'orbit-okx': ['binance-square', 'binance-profile-monitor'],
  'video-automation': ['gemini-image-studio', 'blog-content-extractor'],
  'bds-phamland': ['affiliate-shop', 'confesso'],
  'affiliate-shop': ['bds-phamland', 'report-builder'],
  'gemini-image-studio': ['video-automation', 'blog-content-extractor'],
  'binance-profile-monitor': ['binance-square', 'orbit-okx'],
  'blog-content-extractor': ['gemini-image-studio', 'report-builder'],
  'report-builder': ['blog-content-extractor', 'affiliate-shop'],
  confesso: ['bds-phamland', 'hoctap'],
  hoctap: ['lumen-reader', 'task-planner'],
  'lumen-reader': ['hoctap', 'task-planner'],
  'task-planner': ['lumen-reader', 'hoctap'],
  yeuthuong: ['confesso', 'hoctap'],
};

export const relatedWork = (slug) =>
  (relatedSlugs[slug] ?? []).map((relatedSlug) => workBySlug(relatedSlug)).filter(Boolean);
