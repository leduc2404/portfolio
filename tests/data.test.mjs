import assert from 'node:assert/strict';
import test from 'node:test';
import { capabilities } from '../src/data/capabilities.js';
import { diagrams, diagramSlugs } from '../src/data/diagrams.js';
import { record } from '../src/data/record.js';
import { relatedSlugs, relatedWork } from '../src/data/related.js';
import { work, workBySlug } from '../src/data/work.js';

test('work index has unique slugs, complete vi/en copy and 3 specs each', () => {
  const seen = new Set();
  assert.ok(work.length >= 14);

  for (const project of work) {
    assert.ok(project.slug && !seen.has(project.slug), `duplicate or missing slug: ${project.slug}`);
    seen.add(project.slug);
    assert.equal(project.specs?.length, 3, `${project.slug} must declare 3 factual specs`);
    assert.ok(['automation', 'ai', 'web', 'local'].includes(project.domain), `bad domain for ${project.slug}`);
    assert.equal(project.constraints.vi.length, project.constraints.en.length);
    assert.equal(project.approach.vi.length, project.approach.en.length);
    assert.equal(project.notes.vi.length, project.notes.en.length);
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

test('all 7 interactive blueprints have valid nodes, edges and vi/en inspector copy', () => {
  assert.equal(diagramSlugs.size, 7);

  for (const [slug, diagram] of Object.entries(diagrams)) {
    assert.ok(workBySlug(slug), `blueprint ${slug} does not match any project`);
    const ids = new Set(diagram.nodes.map((node) => node.id));
    assert.equal(ids.size, diagram.nodes.length, `duplicate node id in ${slug}`);
    if (diagram.defaultNode) {
      assert.ok(ids.has(diagram.defaultNode), `invalid defaultNode in ${slug}`);
    }
    for (const node of diagram.nodes) {
      assert.ok(node.detail.vi.mechanism.trim(), `missing vi mechanism in ${slug}/${node.id}`);
      assert.ok(node.detail.vi.guard.trim(), `missing vi guard in ${slug}/${node.id}`);
      assert.ok(node.detail.en.mechanism.trim(), `missing en mechanism in ${slug}/${node.id}`);
      assert.ok(node.detail.en.guard.trim(), `missing en guard in ${slug}/${node.id}`);
    }
    for (const edge of diagram.edges) {
      assert.ok(ids.has(edge.from) && ids.has(edge.to), `dangling edge in ${slug}`);
    }
  }
});

test('operating record preserves coarse numeric amounts and bilingual footnote', () => {
  assert.ok(record.programs.length >= 3);
  for (const item of record.programs) {
    assert.ok(Number.isFinite(item.amount) && item.amount > 0);
    assert.ok(item.label.vi && item.label.en);
  }
  assert.ok(record.footnote.vi && record.footnote.en);
});
