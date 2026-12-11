import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  GitHub,
  LinkChain,
  Printer,
} from '../components/Icons';
import Reveal from '../components/Reveal';
import SystemBlueprint from '../components/diagrams/SystemBlueprint';
import { diagramSlugs } from '../data/diagrams';
import { relatedWork } from '../data/related';
import { absoluteUrl, caseJsonLd, personJsonLd } from '../data/site';
import { work, workBySlug } from '../data/work';
import { useLang } from '../i18n/lang';
import { copyText } from '../lib/clipboard';
import { estimateReadingMinutes } from '../lib/search';
import { useMeta } from '../lib/useMeta';
import NotFound from './NotFound';

const isEditable = (target) => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
};

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const project = workBySlug(slug);
  const [activeSection, setActiveSection] = useState('section-context');
  const [copiedLink, setCopiedLink] = useState(false);
  const copyTimerRef = useRef(0);

  useMeta({
    title: project ? `${project.title} — Lê Đức` : t.meta.notFoundTitle,
    description: project ? project.summary[lang] : t.notFound.body,
    path: project ? `/${lang}/work/${project.slug}` : `/${lang}`,
    lang,
    type: project ? 'article' : 'website',
    image: project ? `/og/${project.slug}.png` : '/og/home.png',
    imageAlt: project ? `${project.title} — Lê Đức` : t.meta.homeTitle,
    jsonLd: project ? caseJsonLd(project, lang) : personJsonLd,
    noindex: !project,
  });

  const projectIndex = project ? work.indexOf(project) : -1;
  const prevProject = projectIndex > 0 ? work[projectIndex - 1] : null;
  const nextProject = projectIndex >= 0 && projectIndex < work.length - 1 ? work[projectIndex + 1] : null;
  const hasNotesSection = Boolean(
    project && ((project.notes?.[lang]?.length ?? 0) > 0 || project.incident?.[lang])
  );
  const related = useMemo(() => (project ? relatedWork(slug) : []), [project, slug]);

  const outlineItems = useMemo(() => {
    if (!project) return [];
    const list = [
      { id: 'section-context', num: '01', label: t.case.context },
      { id: 'section-constraints', num: '02', label: t.case.constraints },
      { id: 'section-approach', num: '03', label: t.case.approach },
    ];
    if (hasNotesSection) {
      list.push({ id: 'section-notes', num: '04', label: t.case.notes });
    }
    if (related.length > 0) {
      list.push({ id: 'section-related', num: '↗', label: t.case.related });
    }
    return list;
  }, [project, hasNotesSection, related.length, t]);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  useEffect(() => {
    if (!project || outlineItems.length === 0) return undefined;

    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (atBottom) {
        setActiveSection(outlineItems[outlineItems.length - 1].id);
        return;
      }

      let current = outlineItems[0].id;
      outlineItems.forEach((item) => {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= 160) current = item.id;
      });
      setActiveSection(current);
    };

    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [project, outlineItems]);

  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isEditable(event.target)) return;
      if (event.key === '[' && prevProject) {
        event.preventDefault();
        navigate(`/${lang}/work/${prevProject.slug}`);
      } else if (event.key === ']' && nextProject) {
        event.preventDefault();
        navigate(`/${lang}/work/${nextProject.slug}`);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, prevProject, nextProject, lang, navigate]);

  if (!project) return <NotFound />;

  const constraints = project.constraints[lang];
  const approach = project.approach[lang];
  const notes = project.notes ? project.notes[lang] : [];
  const incident = project.incident ? project.incident[lang] : '';
  const specs = project.specs ?? [];
  const hasDiagram = diagramSlugs.has(project.slug);
  const readMinutes = estimateReadingMinutes(project, lang);

  const linkLabel = (link) => (link.label ? link.label[lang] : t.case[link.kind] || t.case.external);

  const handleCopyLink = async () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : absoluteUrl(`/${lang}/work/${project.slug}`);
    const ok = await copyText(url);
    if (!ok) return;
    setCopiedLink(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <article className="case" key={slug}>
      <header className="case-head container">
        <Link className="case-back" to={`/${lang}#work`}>
          <ArrowLeft width={14} height={14} />
          {t.case.back}
        </Link>

        <p className="eyebrow case-kicker">
          <span>{String(projectIndex + 1).padStart(2, '0')} / {String(work.length).padStart(2, '0')}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{t.case.readTime.replace('{min}', readMinutes)}</span>
        </p>

        <h1 className="case-title">{project.title}</h1>
        <p className="case-lede">{project.summary[lang]}</p>

        <div className="case-actions">
          {project.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={index === 0 ? 'btn' : 'link-arrow'}
              target="_blank"
              rel="noreferrer"
            >
              {link.kind === 'source' ? <GitHub width={14} height={14} /> : null}
              {linkLabel(link)}
              {link.kind === 'source' ? null : <ArrowUpRight width={14} height={14} />}
            </a>
          ))}

          <button type="button" className="case-tool-btn" onClick={handleCopyLink}>
            {copiedLink ? <Check width={14} height={14} /> : <LinkChain width={14} height={14} />}
            <span>{copiedLink ? t.case.copiedLink : t.case.copyLink}</span>
          </button>

          <button type="button" className="case-print" onClick={() => window.print()}>
            <Printer width={14} height={14} />
            {t.case.print}
          </button>
        </div>

        {specs.length > 0 ? (
          <dl className="case-specs">
            {specs.map((spec) => (
              <div key={spec.label.en}>
                <dt>{spec.label[lang]}</dt>
                <dd>{spec.value[lang]}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </header>

      <div className="case-body container">
        <aside>
          <div className="case-rail">
            <dl className="case-meta">
              <div>
                <dt>{t.case.meta.role}</dt>
                <dd>{project.role[lang]}</dd>
              </div>
              <div>
                <dt>{t.case.meta.year}</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>{t.case.meta.status}</dt>
                <dd>
                  <span className={`status status-${project.status}`}>
                    <span className="status-dot" />
                    {t.work.status[project.status]}
                  </span>
                </dd>
              </div>
              <div className="case-meta-stack">
                <dt>{t.case.meta.stack}</dt>
                <dd>
                  <ul>
                    {project.stack.map((item) => (
                      <li key={item}>
                        <Link
                          to={`/${lang}?q=${encodeURIComponent(item.split(' / ')[0].split(' ')[0])}#work`}
                          title={t.case.stackFilterHint.replace('{tech}', item)}
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <nav className="case-outline" aria-label={t.a11y.caseOutline}>
              <p className="eyebrow">{t.case.outline}</p>
              <ol>
                {outlineItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={activeSection === item.id ? 'is-active' : undefined}
                      aria-current={activeSection === item.id ? 'location' : undefined}
                    >
                      <span className="mono">{item.num}</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        <div className="case-content">
          <Reveal as="section" className="case-section" id="section-context" immediate>
            <h2>{t.case.context}</h2>
            <p className="case-context">{project.context[lang]}</p>
            {hasDiagram ? <SystemBlueprint slug={project.slug} /> : null}
          </Reveal>

          <Reveal as="section" className="case-section" id="section-constraints">
            <h2>{t.case.constraints}</h2>
            <ul className="case-list">
              {constraints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="case-section" id="section-approach">
            <h2>{t.case.approach}</h2>
            <ol className="approach">
              {approach.map((step, index) => (
                <li key={step.title}>
                  <span className="approach-num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {hasNotesSection ? (
            <Reveal as="section" className="case-section case-section-last" id="section-notes">
              <h2>{t.case.notes}</h2>
              {incident ? (
                <div className="case-incident">
                  <p className="eyebrow">{t.case.incident}</p>
                  <p>{incident}</p>
                </div>
              ) : null}
              {notes.length > 0 ? (
                <ul className="case-list">
                  {notes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ) : null}

          {related.length > 0 ? (
            <Reveal
              as="section"
              className="case-related"
              id="section-related"
              aria-labelledby="case-related-title"
            >
              <div className="case-related-head">
                <h2 id="case-related-title">{t.case.related}</h2>
                <p>{t.case.relatedNote}</p>
              </div>
              <div className="case-related-grid">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    className="case-related-card"
                    to={`/${lang}/work/${item.slug}`}
                  >
                    <span className="eyebrow">
                      {item.category[lang]} · {item.year}
                    </span>
                    <span className="case-related-title">{item.title}</span>
                    <span className="case-related-summary">{item.summary[lang]}</span>
                    <span className="case-related-arrow" aria-hidden="true">
                      <ArrowUpRight width={14} height={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          ) : null}

          <nav className="case-pager" aria-label={t.case.all}>
            {prevProject ? (
              <Link className="case-pager-link" to={`/${lang}/work/${prevProject.slug}`}>
                <span className="eyebrow">
                  <ArrowLeft width={12} height={12} /> {t.case.prev}
                </span>
                <span className="case-pager-title">{prevProject.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link className="case-pager-link case-pager-next" to={`/${lang}/work/${nextProject.slug}`}>
                <span className="eyebrow">
                  {t.case.next} <ArrowRight width={12} height={12} />
                </span>
                <span className="case-pager-title">{nextProject.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>

          <Link className="case-all link-quiet" to={`/${lang}#work`}>
            <ArrowLeft width={12} height={12} />
            {t.case.all}
          </Link>
        </div>
      </div>
    </article>
  );
}
