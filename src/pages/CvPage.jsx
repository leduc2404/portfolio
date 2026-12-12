import { Link } from 'react-router-dom';
import CopyEmailButton from '../components/CopyEmailButton';
import { ArrowLeft, ArrowUpRight, Printer } from '../components/Icons';
import { capabilities } from '../data/capabilities';
import { cvJsonLd, site } from '../data/site';
import { work } from '../data/work';
import { useLang } from '../i18n/lang';
import { useMeta } from '../lib/useMeta';

export default function CvPage() {
  const { lang, t } = useLang();

  useMeta({
    title: t.cv.metaTitle,
    description: t.cv.metaDescription,
    path: `/${lang}/cv`,
    lang,
    type: 'profile',
    image: '/og/cv.png',
    imageAlt: t.cv.metaTitle,
    jsonLd: cvJsonLd(lang),
  });

  return (
    <article className="cv-page container">
      <div className="cv-bar">
        <Link className="case-back" to={`/${lang}`}>
          <ArrowLeft width={15} height={15} />
          {t.cv.back}
        </Link>

        <div className="cv-bar-actions">
          <CopyEmailButton compact />
          <button type="button" className="btn cv-print-btn" onClick={() => window.print()}>
            <Printer width={14} height={14} />
            {t.cv.print}
          </button>
        </div>
      </div>

      <div className="cv-sheet">
        <header className="cv-mast">
          <div className="cv-mast-main">
            <h1 className="cv-name">{t.hero.name}</h1>
            <p className="cv-role mono">{t.cv.role}</p>
            <p className="cv-summary">{t.cv.summary}</p>
          </div>

          <dl className="cv-contact mono">
            <div>
              <dt>{t.hero.facts.mail}</dt>
              <dd>
                <a href={`mailto:${site.mail}`}>{site.mail}</a>
              </dd>
            </div>
            <div>
              <dt>Web</dt>
              <dd>
                <a href={site.url}>leducisme.cv</a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={site.github} target="_blank" rel="noreferrer">
                  github.com/{site.githubHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.profile.facts.base}</dt>
              <dd>{t.profile.facts.baseValue}</dd>
            </div>
          </dl>
        </header>

        <div className="cv-grid">
          <aside className="cv-rail">
            <section className="cv-block">
              <h2 className="cv-heading">{t.cv.educationTitle}</h2>
              <p className="cv-edu-degree">{t.profile.facts.educationValue}</p>
            </section>

            <section className="cv-block">
              <h2 className="cv-heading">{t.cv.skillsTitle}</h2>
              <ul className="cv-skill-groups">
                {capabilities.map((cap) => (
                  <li key={cap.id} className="cv-skill-item">
                    <strong>{cap.title[lang]}</strong>
                    <ul className="tag-inline">
                      {cap.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-block">
              <h2 className="cv-heading">{t.cv.highlightsTitle}</h2>
              <ul className="cv-highlights-list">
                {t.cv.highlights.map((item) => (
                  <li key={item.value}>
                    <span className="cv-hl-val">{item.value}</span>
                    <span className="cv-hl-text">{item.label}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-block">
              <h2 className="cv-heading">{t.cv.principlesTitle}</h2>
              <ul className="cv-principles">
                {t.cv.principles.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="cv-block cv-block-last">
              <h2 className="cv-heading">{t.cv.languagesTitle}</h2>
              <p className="cv-lang-text">{t.profile.facts.languagesValue}</p>
              <p className="cv-updated mono">
                {t.cv.updated}: {site.updated}
              </p>
            </section>
          </aside>

          <div className="cv-main">
            <section className="cv-block cv-block-last">
              <h2 className="cv-heading">{t.cv.projectsTitle}</h2>
              <ol className="cv-projects">
                {work.map((project) => (
                  <li key={project.slug} className="cv-project">
                    <div className="cv-project-head">
                      <div className="cv-project-title-wrap">
                        <span className="cv-project-code mono">{project.code}</span>
                        <h3>{project.title}</h3>
                      </div>

                      <div className="cv-project-right">
                        <span className="cv-project-meta mono">
                          {project.kind[lang]} · {project.year} · {t.work.status[project.status]}
                        </span>
                        <Link className="cv-project-link mono" to={`/${lang}/work/${project.slug}`}>
                          {t.cv.inspect}
                          <ArrowUpRight width={12} height={12} />
                        </Link>
                      </div>
                    </div>

                    <ul className="cv-project-bullets">
                      {project.cvBullets[lang].map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <ul className="tag-inline cv-project-stack">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
