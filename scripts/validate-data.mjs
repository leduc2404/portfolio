import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { capabilities } from '../src/data/capabilities.js';
import { diagrams } from '../src/data/diagrams.js';
import { directoryGroups, directoryItems } from '../src/data/directory.js';
import { record } from '../src/data/record.js';
import { relatedSlugs } from '../src/data/related.js';
import { work } from '../src/data/work.js';

const errors = [];
const locales = ['vi', 'en'];
const slugs = new Set();
const groups = new Set(['systems', 'personal']);
const domains = new Set(['automation', 'ai', 'web', 'local']);
const statuses = new Set(['operating', 'live', 'shipped']);

const isLocalized = (value) =>
  value && locales.every((locale) => typeof value[locale] === 'string' && value[locale].trim());

for (const project of work) {
  if (!project.slug) errors.push('project missing slug');
  if (slugs.has(project.slug)) errors.push(`duplicate slug: ${project.slug}`);
  slugs.add(project.slug);

  for (const key of ['title', 'year', 'code']) {
    if (!project[key]) errors.push(`${project.slug}: missing ${key}`);
  }

  for (const key of ['role', 'summary', 'context', 'kind', 'ledgerMeta']) {
    if (!isLocalized(project[key])) errors.push(`${project.slug}: missing or empty ${key}.vi / ${key}.en`);
  }

  if (!isLocalized(project.category)) errors.push(`${project.slug}: missing or empty category.vi / category.en`);
  if (!groups.has(project.group)) errors.push(`${project.slug}: bad group ${project.group}`);
  if (!domains.has(project.domain)) errors.push(`${project.slug}: bad domain ${project.domain}`);
  if (!statuses.has(project.status)) errors.push(`${project.slug}: bad status ${project.status}`);
  if (!Array.isArray(project.stack) || project.stack.length < 3) errors.push(`${project.slug}: stack needs at least 3 items`);
  if (!Array.isArray(project.links)) errors.push(`${project.slug}: links must be an array`);

  if (!Array.isArray(project.specs) || project.specs.length !== 3) {
    errors.push(`${project.slug}: specs must have exactly 3 entries`);
  } else {
    for (const spec of project.specs) {
      if (!isLocalized(spec.label) || !isLocalized(spec.value)) {
        errors.push(`${project.slug}: spec missing vi/en label or value`);
      }
    }
  }

  for (const key of ['constraints', 'approach', 'notes', 'cvBullets']) {
    const vi = project[key]?.vi?.length ?? 0;
    const en = project[key]?.en?.length ?? 0;
    if (vi !== en) errors.push(`${project.slug}: ${key} length ${vi}/${en}`);
    if (!vi) errors.push(`${project.slug}: empty ${key}`);
  }

  if (project.incident && !isLocalized(project.incident)) {
    errors.push(`${project.slug}: incident needs vi/en text`);
  }

  for (const step of project.approach?.vi ?? []) {
    if (!step.title || !step.body) errors.push(`${project.slug}: approach step missing title/body`);
  }
  for (const step of project.approach?.en ?? []) {
    if (!step.title || !step.body) errors.push(`${project.slug}: approach step missing title/body`);
  }

  for (const link of project.links ?? []) {
    if (!/^https?:\/\//.test(link.href)) errors.push(`${project.slug}: bad link ${link.href}`);
    if (!['live', 'source', 'external'].includes(link.kind)) errors.push(`${project.slug}: bad link kind ${link.kind}`);
  }
}

for (const project of work) {
  if (!relatedSlugs[project.slug]) errors.push(`related: ${project.slug} has no entries`);
}

for (const [slug, related] of Object.entries(relatedSlugs)) {
  if (!slugs.has(slug)) errors.push(`related: unknown source ${slug}`);
  if (!Array.isArray(related) || related.length !== 2) errors.push(`related: ${slug} needs two entries`);
  if (new Set(related).size !== related.length) errors.push(`related: ${slug} contains duplicates`);

  for (const target of related) {
    if (!slugs.has(target)) errors.push(`related: ${slug} points to unknown ${target}`);
    if (target === slug) errors.push(`related: ${slug} points to itself`);
  }
}

for (const cap of capabilities) {
  if (!isLocalized(cap.title) || !isLocalized(cap.note)) {
    errors.push(`capabilities: ${cap.id} missing vi/en title or note`);
  }
  if (!slugs.has(cap.evidence)) {
    errors.push(`capabilities: ${cap.id} points to unknown evidence ${cap.evidence}`);
  }
}

for (const [slug, diagram] of Object.entries(diagrams)) {
  if (!slugs.has(slug)) errors.push(`diagram: unknown project slug ${slug}`);
  if (!isLocalized(diagram.title) || !isLocalized(diagram.desc)) {
    errors.push(`diagram ${slug}: missing vi/en title or desc`);
  }
  const nodeIds = new Set();
  for (const node of diagram.nodes ?? []) {
    if (!node.id || nodeIds.has(node.id)) errors.push(`diagram ${slug}: bad or duplicate node id ${node.id}`);
    nodeIds.add(node.id);
    if (!isLocalized(node.title) || !node.stage) errors.push(`diagram ${slug}/${node.id}: missing vi/en title or stage`);
    for (const locale of locales) {
      if (!node.detail?.[locale]?.mechanism || !node.detail?.[locale]?.guard) {
        errors.push(`diagram ${slug}/${node.id}: missing ${locale} detail mechanism/guard`);
      }
    }
  }
  if (diagram.defaultNode && !nodeIds.has(diagram.defaultNode)) {
    errors.push(`diagram ${slug}: unknown defaultNode ${diagram.defaultNode}`);
  }
  for (const edge of diagram.edges ?? []) {
    if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
      errors.push(`diagram ${slug}: edge ${edge.from}->${edge.to} points to unknown node`);
    }
  }
  for (const edge of diagram.compactEdges ?? []) {
    if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
      errors.push(`diagram ${slug}: compactEdge ${edge.from}->${edge.to} points to unknown node`);
    }
  }
}

if (!Array.isArray(record.programs) || record.programs.length === 0) {
  errors.push('record: programs must be a non-empty array');
}

for (const program of record.programs ?? []) {
  if (!Number.isFinite(program.amount)) errors.push(`record: ${program.id} amount is not a number`);
  if (!isLocalized(program.label) || !isLocalized(program.note)) errors.push(`record: ${program.id} label/note missing vi/en`);
}

if (!isLocalized(record.footnote)) errors.push('record: footnote missing vi/en');
if (!record.updated) errors.push('record: missing updated date');

// Directory & Vercel sync checks
const root = fileURLToPath(new URL('..', import.meta.url));
const vercelConfig = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'));
const validGroups = new Set(directoryGroups.map((g) => g.id));
const dirIds = new Set();
const goSlugs = new Set();
const proxyPaths = new Set();

for (const item of directoryItems) {
  if (!item.id || dirIds.has(item.id)) errors.push(`directory: duplicate or missing id ${item.id}`);
  dirIds.add(item.id);
  if (!validGroups.has(item.group)) errors.push(`directory ${item.id}: bad group ${item.group}`);
  if (!item.title || !item.note) errors.push(`directory ${item.id}: missing title or note`);
  if (!['proxy', 'redirect'].includes(item.mode)) errors.push(`directory ${item.id}: bad mode ${item.mode}`);
  if (!/^https?:\/\//.test(item.target || '')) errors.push(`directory ${item.id}: bad target ${item.target}`);

  if (item.mode === 'redirect') {
    if (!item.goSlug || goSlugs.has(item.goSlug)) {
      errors.push(`directory ${item.id}: missing or duplicate goSlug ${item.goSlug}`);
    }
    goSlugs.add(item.goSlug);
    if (item.shortPath !== `/go/${item.goSlug}`) {
      errors.push(`directory ${item.id}: shortPath must match /go/${item.goSlug}`);
    }
    const redirect = (vercelConfig.redirects ?? []).find((r) => r.source === `/go/${item.goSlug}`);
    if (!redirect) {
      errors.push(`vercel.json: missing redirect for /go/${item.goSlug} (run npm run sync:routes)`);
    } else if (redirect.destination !== item.target) {
      errors.push(`vercel.json: /go/${item.goSlug} destination mismatch`);
    }
  } else {
    proxyPaths.add(item.shortPath);
  }
}

for (const rewrite of vercelConfig.rewrites ?? []) {
  const src = rewrite.source;
  if (src === '/(.*)' || src.includes(':path*')) continue;
  if (!proxyPaths.has(src)) {
    errors.push(`directory: vercel.json rewrite ${src} is missing from src/data/directory.js`);
  }
}

const systems = work.filter((project) => project.group === 'systems').length;
const personal = work.filter((project) => project.group === 'personal').length;

console.log(`work entries: ${work.length} (${systems} systems, ${personal} personal)`);
console.log(`interactive blueprints: ${Object.keys(diagrams).length}`);
console.log(`record programmes: ${record.programs.length}, updated ${record.updated}`);
console.log(`directory entries: ${directoryItems.length} (${proxyPaths.size} proxy, ${goSlugs.size} /go)`);
console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'data: ok');

if (errors.length) process.exitCode = 1;
