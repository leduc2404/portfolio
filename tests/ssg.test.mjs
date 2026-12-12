import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { diagramSlugs } from '../src/data/diagrams.js';
import { work } from '../src/data/work.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = resolve(root, 'dist');

test('prerendered SSG HTML exists with semantic body content for core routes', async () => {
  const targets = [
    { file: resolve(dist, 'vi', 'index.html'), expect: 'Hệ thống tiêu biểu' },
    { file: resolve(dist, 'en', 'index.html'), expect: 'Selected systems' },
    { file: resolve(dist, 'vi', 'cv', 'index.html'), expect: 'cv-sheet' },
    { file: resolve(dist, 'en', 'cv', 'index.html'), expect: 'cv-sheet' },
  ];

  for (const target of targets) {
    assert.ok(existsSync(target.file), `missing ${target.file}`);
    const html = await readFile(target.file, 'utf8');
    assert.ok(html.includes('<main id="main"'), `missing prerendered main in ${target.file}`);
    assert.ok(html.includes(target.expect), `missing "${target.expect}" in ${target.file}`);
    assert.ok(html.includes('contact@leducisme.cv'), `missing contact email in ${target.file}`);
  }
});

test('all 5 flagship case study SSG pages include prerendered SVG blueprint markup', async () => {
  assert.equal(diagramSlugs.size, 5);
  for (const slug of diagramSlugs) {
    const file = resolve(dist, 'en', 'work', slug, 'index.html');
    const html = await readFile(file, 'utf8');
    assert.ok(html.includes(`data-blueprint="${slug}"`), `missing prerendered blueprint for ${slug}`);
    assert.ok(html.includes('blueprint-inspector'), `missing stage inspector for ${slug}`);
  }
});

test('machine-readable llms.txt and llms-full.txt cover all 5 flagship systems', async () => {
  const llms = await readFile(resolve(dist, 'llms.txt'), 'utf8');
  const llmsFull = await readFile(resolve(dist, 'llms-full.txt'), 'utf8');

  assert.ok(llms.includes('https://leducisme.cv/en/cv'));
  assert.ok(llms.includes('contact@leducisme.cv'));
  assert.ok(llms.includes('https://leducisme.cv/llms-full.txt'));

  for (const project of work) {
    assert.ok(llms.includes(project.slug), `llms.txt missing ${project.slug}`);
    assert.ok(llmsFull.includes(project.title), `llms-full.txt missing ${project.title}`);
  }

  const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
  assert.ok(!sitemap.includes('/hub'), 'sitemap.xml must exclude /hub');
  assert.ok(!sitemap.includes('/go/'), 'sitemap.xml must exclude /go/');
  assert.ok(!llms.includes('/hub'), 'llms.txt must exclude /hub');
  assert.ok(!llmsFull.includes('/hub'), 'llms-full.txt must exclude /hub');
});
