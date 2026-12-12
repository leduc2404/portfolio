import { useState } from 'react';
import { Link } from 'react-router-dom';
import { work } from '../data/work';
import { useLang } from '../i18n/lang';
import SystemBlueprint from './diagrams/SystemBlueprint';
import { ArrowRight, ArrowUpRight, GitHub } from './Icons';
import SectionHead from './SectionHead';

export default function WorkIndex() {
  const { lang, t } = useLang();
  const [selectedSlug, setSelectedSlug] = useState(work[0].slug);
  const [expandedAll, setExpandedAll] = useState(false);

  const activeProject = work.find((item) => item.slug === selectedSlug) ?? work[0];

  const renderDetailPane = (project) => (
    <div className="dispatch-pane">
      <div className="dispatch-pane-head">
        <div className="dispatch-pane-id">
          <span className="mono dispatch-code">{project.code}</span>
          <span className="mono dispatch-kind">{project.kind[lang]}</span>
        </div>
        <span className={`status status-${project.status}`}>
          <span className="status-dot" aria-hidden="true" />
          {t.work.status[project.status]}
        </span>
      </div>

      <SystemBlueprint
        key={project.slug}
        slug={project.slug}
        mode="compact"
        headerTag={project.code}
      />

      <p className="dispatch-summary">{project.summary[lang]}</p>

      <dl className="dispatch-specs">
        {project.specs.map((spec) => (
          <div key={spec.label.en}>
            <dt className="mono">{spec.label[lang]}</dt>
            <dd>{spec.value[lang]}</dd>
          </div>
        ))}
      </dl>

      <ul className="tag-inline" aria-label={t.case.meta.stack}>
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className="dispatch-actions">
        <Link className="link-arrow" to={`/${lang}/work/${project.slug}`}>
          {t.work.readCase}
          <ArrowRight width={14} height={14} />
        </Link>

        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="dispatch-ext mono"
            target="_blank"
            rel="noreferrer"
          >
            {link.kind === 'source' ? <GitHub width={13} height={13} /> : null}
            <span>
              {link.label
                ? link.label[lang]
                : link.kind === 'source'
                  ? t.work.viewSource
                  : t.work.liveDemo}
            </span>
            <ArrowUpRight width={12} height={12} />
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="work-bar">
          <SectionHead title={t.work.title} note={t.work.note} />

          <button
            type="button"
            className="btn-secondary work-mode-btn mono"
            onClick={() => setExpandedAll((value) => !value)}
            aria-pressed={expandedAll}
          >
            {expandedAll ? t.work.ledgerMode : t.work.expandAll}
          </button>
        </div>

        {expandedAll ? (
          <ol className="manifest-expanded-list">
            {work.map((project) => (
              <li key={project.slug} className="manifest-expanded-item">
                <div className="manifest-expanded-head">
                  <span className="mono manifest-expanded-code">{project.code}</span>
                  <h3>
                    <Link to={`/${lang}/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <span className="mono manifest-expanded-year">{project.year}</span>
                </div>
                {renderDetailPane(project)}
              </li>
            ))}
          </ol>
        ) : (
          <div className="dispatch-board">
            <ul className="dispatch-list" role="tablist" aria-label={t.work.title}>
              {work.map((project) => {
                const isSelected = project.slug === activeProject.slug;
                return (
                  <li
                    key={project.slug}
                    className={`dispatch-item${isSelected ? ' is-active' : ''}`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`panel-${project.slug}`}
                      id={`tab-${project.slug}`}
                      className="dispatch-row-btn"
                      onClick={() => setSelectedSlug(project.slug)}
                    >
                      <span className="dispatch-row-code mono">{project.code}</span>
                      <span className="dispatch-row-main">
                        <span className="dispatch-row-title">{project.title}</span>
                        <span className="dispatch-row-meta mono">{project.ledgerMeta[lang]}</span>
                      </span>
                      <span className={`dispatch-row-status status status-${project.status}`}>
                        <span className="status-dot" aria-hidden="true" />
                        <span>{t.work.status[project.status]}</span>
                      </span>
                    </button>

                    <div
                      id={`panel-mobile-${project.slug}`}
                      className="dispatch-mobile-panel"
                      hidden={!isSelected}
                    >
                      {isSelected ? renderDetailPane(project) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div
              className="dispatch-desktop-panel"
              role="tabpanel"
              id={`panel-${activeProject.slug}`}
              aria-labelledby={`tab-${activeProject.slug}`}
            >
              {renderDetailPane(activeProject)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
