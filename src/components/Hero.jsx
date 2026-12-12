import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import CopyEmailButton from './CopyEmailButton';
import { ArrowUpRight } from './Icons';

export default function Hero() {
  const { lang, t } = useLang();

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-manifest">
          <div className="hero-main">
            <h1 className="hero-name">{t.hero.name}</h1>
            <p className="hero-role mono">{t.hero.roleLine}</p>

            <p className="hero-lede">{t.hero.lede}</p>

            <div className="hero-actions">
              <Link className="btn" to={`/${lang}/cv`}>
                {t.hero.cvCta}
                <ArrowUpRight width={15} height={15} />
              </Link>
              <div className="hero-mail-box">
                <a className="hero-mail-link mono" href={`mailto:${t.contact.mail}`}>
                  {t.contact.mail}
                </a>
                <CopyEmailButton compact className="hero-copy-inline" />
              </div>
            </div>
          </div>

          <dl className="hero-ledger">
            <div>
              <dt className="mono">{t.hero.facts.placeLabel}</dt>
              <dd>{t.hero.facts.placeValue}</dd>
            </div>
            <div>
              <dt className="mono">{t.hero.facts.statusLabel}</dt>
              <dd className="hero-status-row">
                <span className="status-dot status-dot-live" aria-hidden="true" />
                <span>{t.hero.status}</span>
              </dd>
            </div>
            <div>
              <dt className="mono">{t.hero.facts.studyLabel}</dt>
              <dd>{t.hero.facts.studyValue}</dd>
            </div>
            <div>
              <dt className="mono">{t.hero.facts.scopeLabel}</dt>
              <dd>{t.hero.facts.scopeValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
