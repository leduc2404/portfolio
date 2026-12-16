// Generate the 1200x630 social cards from scripts/og-card.html.
// Chrome is only needed when the cards are regenerated, not for a normal build.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { work } from '../src/data/work.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const outputDir = resolve(root, 'public', 'og');
const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = chromeCandidates.find((candidate) => existsSync(candidate));
const statusLabels = { operating: 'Operating', live: 'Live', shipped: 'Shipped' };

if (!chrome) {
  throw new Error('Chrome not found. Set CHROME_PATH before running generate:og.');
}

await mkdir(outputDir, { recursive: true });

function runChrome(args) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(chrome, args, { stdio: 'inherit' });

    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolvePromise();
      else reject(new Error(`Chrome exited with code ${code}`));
    });
  });
}

async function screenshot(name, params) {
  const file = resolve(outputDir, `${name}.png`);
  const page = pathToFileURL(resolve(root, 'scripts', 'og-card.html'));
  page.search = new URLSearchParams(params).toString();

  await runChrome([
    '--headless=new',
    '--disable-gpu',
    '--disable-extensions',
    '--disable-background-networking',
    '--disable-sync',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=5000',
    `--user-data-dir=${resolve(tmpdir(), `leducisme-og-${process.pid}`)}`,
    `--screenshot=${file}`,
    page.href,
  ]);

  console.log(`og: ${name}.png`);
}

const only = process.argv.slice(2);
const shouldRender = (name) => only.length === 0 || only.includes(name);

if (shouldRender('home')) {
  await screenshot('home', {
    kind: 'home',
    title: 'Lê Đức',
    eyebrow: 'Automation & Systems · Ops Manifest',
    subtitle: 'Native Rust/Tauri v2 apps, multi-account automation & local-first web.',
    index: 'Manifest / 2026',
    footerLeft: 'Da Nang, Vietnam',
    footerRight: 'leducisme.cv',
  });
}

if (shouldRender('cv')) {
  await screenshot('cv', {
    kind: 'case',
    title: 'Engineering Dossier & A4 CV',
    eyebrow: 'Native Desktop · Automation · AI Media · Web',
    subtitle: 'Single-page printable A4 engineering summary of 6 flagship systems.',
    index: 'CV-00 / 2026',
    footerLeft: 'Da Nang, Vietnam',
    footerRight: 'leducisme.cv/cv',
  });
}

for (const [index, project] of work.entries()) {
  if (!shouldRender(project.slug)) continue;
  await screenshot(project.slug, {
    kind: 'case',
    title: project.title,
    eyebrow: `${project.category.en} · ${project.year}`,
    index: `${project.code || `SYS-${String(index + 1).padStart(2, '0')}`} / ${project.kind.en}`,
    footerLeft: 'leducisme.cv',
    status: statusLabels[project.status] || project.status,
    statusKind: project.status,
  });
}

console.log(`og cards ready (${only.length ? only.join(', ') : work.length + 2})`);
