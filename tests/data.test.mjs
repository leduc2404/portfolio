import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { capabilities } from '../src/data/capabilities.js';
import { diagrams, diagramSlugs } from '../src/data/diagrams.js';
import { directoryByGoSlug, directoryItems } from '../src/data/directory.js';
import { record } from '../src/data/record.js';
import { relatedSlugs, relatedWork } from '../src/data/related.js';
import { site } from '../src/data/site.js';
import { work, workBySlug } from '../src/data/work.js';
import { estimateReadingMinutes } from '../src/lib/reading.js';

test('work index contains exact 6 flagship systems with complete vi/en copy, codes and cvBullets', () => {
  assert.deepEqual(
    work.map((project) => project.slug),
    ['keepframe', 'binance-square', 'video-automation', 'lumen-reader', 'bds-phamland', 'quitz']
  );

  for (const project of work) {
    assert.match(project.code, /^SYS-0[1-6]$/, `${project.slug} must have SYS-01..06 code`);
    assert.ok(project.kind?.vi && project.kind?.en, `${project.slug} must declare vi/en kind`);
    assert.ok(project.ledgerMeta?.vi && project.ledgerMeta?.en, `${project.slug} must declare vi/en ledgerMeta`);
    assert.equal(project.specs?.length, 3, `${project.slug} must declare 3 factual specs`);
    assert.equal(project.cvBullets?.vi?.length, 2, `${project.slug} must declare 2 vi cvBullets`);
    assert.equal(project.cvBullets?.en?.length, 2, `${project.slug} must declare 2 en cvBullets`);
    assert.ok(['automation', 'ai', 'web', 'local'].includes(project.domain), `bad domain for ${project.slug}`);
    assert.equal(project.constraints.vi.length, project.constraints.en.length);
    assert.equal(project.approach.vi.length, project.approach.en.length);
    assert.equal(project.notes.vi.length, project.notes.en.length);
    assert.ok(estimateReadingMinutes(project, 'vi') >= 1);
    assert.ok(estimateReadingMinutes(project, 'en') >= 1);
  }
});

test('every capability evidence link and relatedWork pair resolves cleanly', () => {
  for (const cap of capabilities) {
    assert.ok(workBySlug(cap.evidence), `unknown capability evidence ${cap.evidence}`);
  }

  for (const project of work) {
    const pair = relatedWork(project.slug);
    assert.equal(pair.length, 2, `${project.slug} should resolve 2 related projects`);
    assert.ok(!relatedSlugs[project.slug].includes(project.slug), `${project.slug} must not self-link`);
  }
});

test('all 6 flagship projects have valid bilingual SVG blueprints for both full and compact views', () => {
  assert.equal(diagramSlugs.size, 6);

  for (const project of work) {
    assert.ok(diagramSlugs.has(project.slug), `missing blueprint for ${project.slug}`);
  }

  for (const [slug, diagram] of Object.entries(diagrams)) {
    assert.ok(workBySlug(slug), `blueprint ${slug} does not match any project`);
    assert.ok(diagram.compactViewBox, `blueprint ${slug} missing compactViewBox`);
    const ids = new Set(diagram.nodes.map((node) => node.id));
    assert.equal(ids.size, diagram.nodes.length, `duplicate node id in ${slug}`);
    if (diagram.defaultNode) {
      assert.ok(ids.has(diagram.defaultNode), `invalid defaultNode in ${slug}`);
    }
    for (const node of diagram.nodes) {
      assert.ok(node.title.vi && node.title.en, `missing vi/en title in ${slug}/${node.id}`);
      assert.ok(node.detail.vi.mechanism.trim(), `missing vi mechanism in ${slug}/${node.id}`);
      assert.ok(node.detail.vi.guard.trim(), `missing vi guard in ${slug}/${node.id}`);
      assert.ok(node.detail.en.mechanism.trim(), `missing en mechanism in ${slug}/${node.id}`);
      assert.ok(node.detail.en.guard.trim(), `missing en guard in ${slug}/${node.id}`);
    }
    for (const edge of diagram.edges) {
      assert.ok(ids.has(edge.from) && ids.has(edge.to), `dangling edge in ${slug}`);
    }
    for (const edge of diagram.compactEdges ?? []) {
      assert.ok(ids.has(edge.from) && ids.has(edge.to), `dangling compactEdge in ${slug}`);
    }
  }
});

test('canonical identity uses contact@leducisme.cv, synced dates, and 3 operating record figures', () => {
  assert.equal(site.mail, 'contact@leducisme.cv');
  assert.equal(record.updated, '12/2026');
  assert.equal(record.programs.length, 3);
  for (const item of record.programs) {
    assert.ok(Number.isFinite(item.amount) && item.amount > 0);
    assert.ok(item.label.vi && item.label.en);
  }
  assert.ok(record.intro.vi && record.intro.en);
  assert.ok(record.footnote.vi && record.footnote.en);
});

test('directory covers all GitHub repos/proxies and stays synced with vercel.json /go redirects', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'));
  const goRedirects = (vercel.redirects ?? []).filter((r) => r.source.startsWith('/go/'));
  const dirRedirects = directoryItems.filter((item) => item.mode === 'redirect');

  assert.equal(directoryItems.length >= 15, true);
  assert.equal(goRedirects.length, dirRedirects.length);
  for (const redirect of goRedirects) {
    const slug = redirect.source.replace('/go/', '');
    const entry = directoryByGoSlug(slug);
    assert.ok(entry, `missing directory item for ${redirect.source}`);
    assert.equal(redirect.destination, entry.target);
  }
  assert.equal(directoryItems.find((i) => i.id === '12a2')?.private, true);
  assert.equal(directoryItems.find((i) => i.id === 'orbit-okx')?.private, true);
  assert.equal(directoryItems.find((i) => i.id === 'exam')?.repoPrivate, true);
  assert.equal(directoryItems.find((i) => i.id === 'snbn')?.private, true);
  assert.equal(directoryItems.find((i) => i.id === 'quynhnhi')?.private, true);
});
