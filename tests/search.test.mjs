import assert from 'node:assert/strict';
import test from 'node:test';
import { work, workBySlug } from '../src/data/work.js';
import {
  domainGroupFor,
  estimateReadingMinutes,
  filterWork,
  normalizeText,
  scoreProjectMatch,
} from '../src/lib/search.js';

test('normalizeText strips Vietnamese diacritics and handles đ/Đ', () => {
  assert.equal(normalizeText('Tự động hoá & Hệ thống'), 'tu dong hoa & he thong');
  assert.equal(normalizeText('Đà Nẵng — Lê Đức'), 'da nang — le duc');
});

test('filterWork supports Vietnamese diacritic-insensitive search queries', () => {
  const byVnQuery = filterWork(work, { query: 'tu dong hoa', lang: 'vi' });
  assert.ok(byVnQuery.some((item) => item.slug === 'binance-square'));
  assert.ok(byVnQuery.some((item) => item.slug === 'orbit-okx'));

  const byRealEstate = filterWork(work, { query: 'bat dong san', lang: 'vi' });
  assert.ok(byRealEstate.some((item) => item.slug === 'bds-phamland'));
});

test('filterWork combines domain, status and stack token filters', () => {
  const operatingAutomation = filterWork(work, {
    domain: 'automation-ai',
    status: 'operating',
    query: 'Gemini',
    lang: 'en',
  });
  const slugs = operatingAutomation.map((item) => item.slug);
  assert.deepEqual(slugs, ['binance-square', 'video-automation', 'gemini-image-studio']);

  const localOnly = filterWork(work, { domain: 'local', lang: 'en' });
  assert.equal(localOnly.length, 4);
  assert.ok(localOnly.every((item) => domainGroupFor(item) === 'local'));
});

test('scoreProjectMatch ranks direct title matches ahead of body matches', () => {
  const lumen = workBySlug('lumen-reader');
  const hoctap = workBySlug('hoctap');
  assert.ok(scoreProjectMatch(lumen, 'Lumen', 'en') > scoreProjectMatch(hoctap, 'Lumen', 'en'));
  assert.ok(scoreProjectMatch(lumen, 'pdf', 'en') > 0);
});

test('estimateReadingMinutes returns sane positive integers for all projects', () => {
  for (const project of work) {
    for (const lang of ['vi', 'en']) {
      const minutes = estimateReadingMinutes(project, lang);
      assert.ok(Number.isInteger(minutes) && minutes >= 1 && minutes <= 10);
    }
  }
});
