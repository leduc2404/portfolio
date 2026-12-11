import { Link, useSearchParams } from 'react-router-dom';
import { diagramSlugs } from '../data/diagrams';
import { work, workBySlug } from '../data/work';
import { useLang } from '../i18n/lang';
import { domainGroupFor, filterWork } from '../lib/search';
import { Close, Search } from './Icons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const groups = [{ key: 'systems' }, { key: 'personal' }];
const domainTabs = ['all', 'automation-ai', 'web', 'local'];
const statusOptions = ['operating', 'live', 'shipped'];

export default function WorkIndex() {
  const { lang, t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawDomain = searchParams.get('domain') || 'all';
  const domain = domainTabs.includes(rawDomain) ? rawDomain : 'all';
  const rawStatus = searchParams.get('status') || 'all';
  const status = statusOptions.includes(rawStatus) ? rawStatus : 'all';
  const query = searchParams.get('q') || '';

  const isFiltered = domain !== 'all' || status !== 'all' || Boolean(query.trim());

  const updateParams = (patch) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (!value || value === 'all') next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('domain');
    next.delete('status');
    next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const systemsCount = work.filter((item) => item.group === 'systems').length;
  const personalCount = work.filter((item) => item.group === 'personal').length;
  const pathItems = [
    { key: 'systems', project: workBySlug('binance-square') },
    { key: 'web', project: workBySlug('bds-phamland') },
    { key: 'local', project: workBySlug('lumen-reader') },
  ].filter((item) => item.project);

  const note = t.work.note
    .replace('{systems}', systemsCount)
    .replace('{personal}', personalCount);

  const domainCounts = {
    all: work.length,
    'automation-ai': work.filter((item) => domainGroupFor(item) === 'automation-ai').length,
    web: work.filter((item) => domainGroupFor(item) === 'web').length,
    local: work.filter((item) => domainGroupFor(item) === 'local').length,
  };

  const filtered = filterWork(work, { domain, status, query, lang });

  const renderRow = (project) => {
    const index = work.indexOf(project) + 1;
    const hasDiagram = diagramSlugs.has(project.slug);
    const hasIncident = Boolean(project.incident);

    return (
      <Reveal as="li" key={project.slug} delay={Math.min(index, 6) * 25}>
        <Link className="work-row" to={`/${lang}/work/${project.slug}`}>
          <span className="work-index">{String(index).padStart(2, '0')}</span>

          <span className="work-body">
            <span className="work-title-line">
              <span className="work-title">{project.title}</span>
              {hasDiagram ? <span className="specimen-tag">{t.work.badges.diagram}</span> : null}
              {hasIncident ? (
                <span className="specimen-tag specimen-tag-muted">{t.work.badges.incident}</span>
              ) : null}
            </span>
            <span className="work-summary">{project.summary[lang]}</span>
          </span>

          <span className="work-meta">
            <span className={`status status-${project.status}`}>
              <span className="status-dot" />
              {t.work.status[project.status]}
            </span>
            <span>{project.category[lang]}</span>
            <span className="work-stack">{project.stack.slice(0, 3).join(' · ')}</span>
            <span className="work-year">{project.year}</span>
          </span>

          <span className="work-arrow" aria-hidden="true">
            <ArrowMark />
          </span>
        </Link>
      </Reveal>
    );
  };

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead index={t.work.index} title={t.work.title} note={note} />

        <div className="work-path">
          <div className="work-path-head">
            <p className="eyebrow">{t.work.pathTitle}</p>
            <p className="work-path-note">{t.work.pathNote}</p>
          </div>
          <div className="work-path-list">
            {pathItems.map(({ key, project }) => (
              <Link key={key} className="work-path-item" to={`/${lang}/work/${project.slug}`}>
                <span className="work-path-label">{t.work.paths[key]}</span>
                <span className="work-path-title">{project.title}</span>
                <span className="work-path-meta">
                  {project.category[lang]} · {project.year}
                  {diagramSlugs.has(project.slug) ? ` · ${t.work.badges.diagram}` : ''}
                </span>
                <span className="work-path-arrow" aria-hidden="true">
                  <ArrowMark />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="work-toolbar" role="region" aria-label={t.work.filters.searchLabel}>
          <div className="work-tabs" role="tablist" aria-label={t.work.filters.searchLabel}>
            {domainTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={domain === tab}
                className={`work-tab${domain === tab ? ' is-active' : ''}`}
                onClick={() => updateParams({ domain: tab })}
              >
                <span>{t.work.filters[tab]}</span>
                <span className="work-tab-count mono">{String(domainCounts[tab]).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          <div className="work-controls">
            <div className="work-statuses" role="group" aria-label={t.work.filters.allStatuses}>
              {statusOptions.map((item) => {
                const pressed = status === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={pressed}
                    className={`work-status-pill status-${item}${pressed ? ' is-active' : ''}`}
                    onClick={() => updateParams({ status: pressed ? 'all' : item })}
                  >
                    <span className="status-dot" />
                    <span>{t.work.status[item]}</span>
                  </button>
                );
              })}
            </div>

            <div className="work-search">
              <Search width={13} height={13} className="work-search-icon" />
              <input
                type="search"
                className="work-search-input"
                value={query}
                onChange={(event) => updateParams({ q: event.target.value })}
                placeholder={t.work.filters.searchPlaceholder}
                aria-label={t.work.filters.searchLabel}
                spellCheck="false"
              />
              {query ? (
                <button
                  type="button"
                  className="work-search-clear"
                  onClick={() => updateParams({ q: '' })}
                  aria-label={t.work.filters.clear}
                >
                  <Close width={12} height={12} />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {isFiltered ? (
          <div className="work-group">
            <div className="work-group-head">
              <span className="eyebrow">
                {t.work.filters.matched}
                {query.trim() ? ` · "${query.trim()}"` : ''}
              </span>
              <span className="work-filter-summary mono">
                <span>
                  {String(filtered.length).padStart(2, '0')} / {String(work.length).padStart(2, '0')}
                </span>
                <button type="button" className="work-reset-link mono" onClick={resetFilters}>
                  {t.work.filters.clear}
                </button>
              </span>
            </div>

            {filtered.length > 0 ? (
              <ol className="work-list">{filtered.map((project) => renderRow(project))}</ol>
            ) : (
              <div className="work-empty">
                <p>{t.work.filters.empty}</p>
                <button type="button" className="link-arrow work-empty-btn" onClick={resetFilters}>
                  {t.work.filters.reset}
                </button>
              </div>
            )}
          </div>
        ) : (
          groups.map((group) => {
            const items = work.filter((item) => item.group === group.key);
            if (!items.length) return null;

            return (
              <div className="work-group" key={group.key}>
                <div className="work-group-head">
                  <span className="eyebrow">{t.work[group.key]}</span>
                  <span className="eyebrow">{String(items.length).padStart(2, '0')}</span>
                </div>

                {group.key === 'personal' ? <p className="work-group-note">{t.work.personalNote}</p> : null}

                <ol className="work-list">{items.map((project) => renderRow(project))}</ol>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

function ArrowMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
