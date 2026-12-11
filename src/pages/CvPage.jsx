import { Link } from 'react-router-dom';
import CopyEmailButton from '../components/CopyEmailButton';
import { ArrowLeft, ArrowUpRight, Printer } from '../components/Icons';
import { capabilities } from '../data/capabilities';
import { record } from '../data/record';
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

  const systems = work.filter((item) => item.group === 'systems');
  const personal = work.filter((item) => item.group === 'personal');

  return (
    <article className="cv-page container">
      <div className="cv-bar">
        <Link className="case-back" to={`/${lang}`}>
          <ArrowLeft width={14} height={14} />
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
        <span className="reg-mark reg-tl" aria-hidden="true" />
        <span className="reg-mark reg-tr" aria-hidden="true" />
        <span className="reg-mark reg-bl" aria-hidden="true" />
        <span className="reg-mark reg-br" aria-hidden="true" />

        <header className="cv-mast">
          <div>
            <p className="eyebrow">{t.cv.kicker}</p>
            <h1 className="cv-name">{t.hero.name}</h1>
            <p className="cv-role">{t.cv.role}</p>
          </div>

          <dl className="cv-contact mono">
            <div>
              <dt>{t.hero.facts.mail}</dt>
              <dd>
                <a href={`mailto:${site.mail}`}>{site.mail}</a>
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
              <dt>Web</dt>
              <dd>
                <a href={site.url}>leducisme.cv/{lang}</a>
              </dd>
            </div>
            <div>
              <dt>{t.profile.facts.base}</dt>
              <dd>{t.profile.facts.baseValue}</dd>
            </div>
          </dl>
        </header>

        <section className="cv-section">
          <h2 className="cv-heading">{t.cv.summaryTitle}</h2>
          <div className="cv-summary-grid">
            <p>{t.profile.p1}</p>
            <p>{t.profile.p2}</p>
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-heading">{t.cv.capabilitiesTitle}</h2>
          <ul className="cv-cap-list">
            {capabilities.map((cap) => (
              <li key={cap.id}>
                <strong>{cap.title[lang]}</strong>
                <span className="mono">{cap.tools.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cv-section">
          <h2 className="cv-heading">{t.cv.systemsTitle}</h2>
          <ol className="cv-work-list">
            {systems.map((project) => (
              <li key={project.slug} className="cv-work-item">
                <div className="cv-work-top">
                  <div className="cv-work-head">
                    <h3>{project.title}</h3>
                    <span className="mono cv-work-meta">
                      {project.category[lang]} · {project.year} · {t.work.status[project.status]}
                    </span>
                  </div>
                  <Link className="cv-work-link mono" to={`/${lang}/work/${project.slug}`}>
                    {t.cv.inspect}
                    <ArrowUpRight width={12} height={12} />
                  </Link>
                </div>
                <p className="cv-work-summary">{project.summary[lang]}</p>
                <p className="cv-work-stack mono">{project.stack.join(' · ')}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="cv-section">
          <h2 className="cv-heading">{t.cv.personalTitle}</h2>
          <ul className="cv-compact-list">
            {personal.map((project) => (
              <li key={project.slug}>
                <Link className="cv-compact-title" to={`/${lang}/work/${project.slug}`}>
                  {project.title}
                </Link>
                <span className="cv-compact-summary">{project.summary[lang]}</span>
                <span className="cv-compact-year mono">{project.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="cv-bottom-grid">
          <section className="cv-section cv-section-clean">
            <h2 className="cv-heading">{t.cv.recordTitle}</h2>
            <ul className="cv-record-list">
              {record.programs.map((program) => (
                <li key={program.id}>
                  <span className="cv-record-val">{program.value}</span>
                  <span>{program.label[lang]}</span>
                </li>
              ))}
            </ul>
            <p className="cv-footnote">{record.footnote[lang]}</p>
          </section>

          <section className="cv-section cv-section-clean">
            <h2 className="cv-heading">{t.cv.educationTitle}</h2>
            <dl className="cv-edu-facts">
              <div>
                <dt>{t.profile.facts.education}</dt>
                <dd>{t.profile.facts.educationValue}</dd>
              </div>
              <div>
                <dt>{t.profile.facts.languages}</dt>
                <dd>{t.profile.facts.languagesValue}</dd>
              </div>
              <div>
                <dt>{t.cv.updated}</dt>
                <dd className="mono">{site.updated}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </article>
  );
}
