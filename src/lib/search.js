// Search, Vietnamese diacritic normalisation, filtering and reading-time helpers.

export function normalizeText(value = '') {
  return String(value)
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function domainGroupFor(project) {
  if (project.domain === 'automation' || project.domain === 'ai') return 'automation-ai';
  if (project.domain === 'web') return 'web';
  return 'local';
}

export function matchesQuery(project, query, lang = 'vi') {
  const normalized = normalizeText(query);
  if (!normalized) return true;

  const tokens = normalized.split(' ').filter(Boolean);
  const haystack = normalizeText(
    [
      project.title,
      project.slug,
      project.year,
      project.status,
      project.group,
      project.domain,
      project.category?.[lang],
      project.category?.en,
      project.category?.vi,
      project.role?.[lang],
      project.summary?.[lang],
      project.summary?.en,
      project.context?.[lang],
      ...(project.stack ?? []),
      ...(project.specs ?? []).flatMap((item) => [item.label?.[lang], item.value?.[lang]]),
      ...(project.constraints?.[lang] ?? []),
    ]
      .filter(Boolean)
      .join(' ')
  );

  return tokens.every((token) => haystack.includes(token));
}

export function filterWork(projects, { domain = 'all', status = 'all', query = '', lang = 'vi' } = {}) {
  return projects.filter((project) => {
    if (domain && domain !== 'all' && domainGroupFor(project) !== domain) return false;
    if (status && status !== 'all' && project.status !== status) return false;
    if (query && !matchesQuery(project, query, lang)) return false;
    return true;
  });
}

export function scoreProjectMatch(project, query, lang = 'vi') {
  const q = normalizeText(query);
  if (!q) return 1;
  const title = normalizeText(project.title);
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  if ((project.stack ?? []).some((tech) => normalizeText(tech).includes(q))) return 45;
  if (normalizeText(project.category?.[lang] ?? '').includes(q)) return 35;
  return matchesQuery(project, q, lang) ? 20 : 0;
}

export function estimateReadingMinutes(project, lang = 'vi') {
  if (!project) return 1;
  const chunks = [
    project.summary?.[lang] ?? '',
    project.context?.[lang] ?? '',
    ...(project.constraints?.[lang] ?? []),
    ...(project.approach?.[lang] ?? []).flatMap((step) => [step.title, step.body]),
    project.incident?.[lang] ?? '',
    ...(project.notes?.[lang] ?? []),
  ];
  const words = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}
