import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { diagramSlugs } from '../data/diagrams';
import { site } from '../data/site';
import { work } from '../data/work';
import { useLang } from '../i18n/lang';
import CopyEmailButton from './CopyEmailButton';
import { ArrowDown, ArrowUpRight, FileText } from './Icons';

const stack = ['Python', 'TypeScript', 'Next.js', 'Playwright', 'Gemini', 'FFmpeg'];

const formatDaNangTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date());

export default function Hero() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const sync = () => setClock(formatDaNangTime());
    const frame = window.requestAnimationFrame(sync);
    const id = window.setInterval(sync, 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(id);
    };
  }, []);

  const operatingCount = work.filter((item) => item.status === 'operating').length;
  const liveCount = work.filter((item) => item.status === 'live').length;
  const mapCount = diagramSlugs.size;

  const handleStackFilter = (tech) => {
    navigate(`/${lang}?q=${encodeURIComponent(tech)}#work`);
    window.requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-main">
          <p className="hero-status">
            <span className="status-dot" />
            <span>{t.hero.status}</span>
            <span className="hero-sep" aria-hidden="true">
              /
            </span>
            <span className="hero-place">{t.hero.place}</span>
          </p>

          <h1 className="hero-name">{t.hero.name}</h1>

          <p className="hero-lede">
            {t.hero.lede[0]}
            <em>{t.hero.lede[1]}</em>
            {t.hero.lede[2]}
          </p>

          <div className="hero-actions">
            <a className="link-arrow" href="#work">
              {t.hero.primary}
              <ArrowDown />
            </a>
            <a className="link-quiet" href="#contact">
              {t.hero.secondary}
              <ArrowUpRight />
            </a>
            <Link className="link-quiet" to={`/${lang}/cv`}>
              <FileText width={13} height={13} />
              {t.hero.cvCta}
            </Link>
          </div>
        </div>

        <aside className="hero-plate" aria-label={t.hero.dossierCode}>
          <span className="reg-mark reg-tl" aria-hidden="true" />
          <span className="reg-mark reg-tr" aria-hidden="true" />
          <span className="reg-mark reg-bl" aria-hidden="true" />
          <span className="reg-mark reg-br" aria-hidden="true" />

          <div className="hero-plate-head mono">
            <span>{t.hero.dossierCode}</span>
            <span className="hero-plate-clock" title={site.coordinates}>
              <span className="status-dot-pulse" aria-hidden="true" />
              {clock} ICT
            </span>
          </div>

          <div className="hero-plate-metrics">
            <div>
              <span className="hero-metric-num">{String(work.length).padStart(2, '0')}</span>
              <span className="hero-metric-label">{t.hero.metrics.dossiers}</span>
            </div>
            <div>
              <span className="hero-metric-num">{String(operatingCount).padStart(2, '0')}</span>
              <span className="hero-metric-label">{t.hero.metrics.operating}</span>
            </div>
            <div>
              <span className="hero-metric-num">{String(liveCount).padStart(2, '0')}</span>
              <span className="hero-metric-label">{t.hero.metrics.live}</span>
            </div>
            <div>
              <span className="hero-metric-num">{String(mapCount).padStart(2, '0')}</span>
              <span className="hero-metric-label">{t.hero.metrics.maps}</span>
            </div>
          </div>

          <dl className="hero-index">
            <div>
              <dt>{t.hero.facts.focus}</dt>
              <dd>{t.hero.facts.focusValue}</dd>
            </div>
            <div>
              <dt>{t.hero.facts.study}</dt>
              <dd>{t.hero.facts.studyValue}</dd>
            </div>
            <div>
              <dt>{t.hero.facts.record}</dt>
              <dd>{t.hero.facts.recordValue}</dd>
            </div>
            <div>
              <dt>{t.hero.facts.mail}</dt>
              <dd className="hero-mail-row">
                <a href={`mailto:${t.contact.mail}`}>{t.contact.mail}</a>
                <CopyEmailButton compact />
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="container hero-stack">
        <span className="eyebrow">{t.hero.stackLabel}</span>
        <ul>
          {stack.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="hero-stack-btn"
                onClick={() => handleStackFilter(item)}
                title={`${t.hero.stackHint}: ${item}`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
