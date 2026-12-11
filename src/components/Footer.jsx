import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { useLang } from '../i18n/lang';
import { ArrowUpRight, GitHub } from './Icons';

export default function Footer({ onOpenPalette }) {
  const { lang, t } = useLang();
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-name">{t.hero.name}</span>
          <span className="brand-meta">leducisme.cv</span>
        </div>

        <div className="footer-center">
          <p className="footer-colophon">{t.footer.colophon}</p>
          <div className="footer-meta-links mono">
            <Link to={`/${lang}/cv`}>{t.footer.cv}</Link>
            <span aria-hidden="true">·</span>
            <a href="/llms.txt" target="_blank" rel="noreferrer">
              {t.footer.llms}
            </a>
            <span aria-hidden="true">·</span>
            <button type="button" className="footer-shortcut-btn mono" onClick={onOpenPalette}>
              {t.footer.shortcut}
            </button>
          </div>
        </div>

        <div className="footer-links">
          <a href={site.github} target="_blank" rel="noreferrer">
            <GitHub />
            GitHub
          </a>
          <a href={`mailto:${t.contact.mail}`}>
            {t.contact.mail}
            <ArrowUpRight width={13} height={13} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>{t.footer.rights.replace('{year}', year)}</p>
        <p className="mono">leducisme.cv</p>
      </div>
    </footer>
  );
}
