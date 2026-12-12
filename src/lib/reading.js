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
