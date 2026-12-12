import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { useLang } from '../i18n/lang';
import { ArrowUpRight } from './Icons';

export default function Footer() {
  const { lang, t } = useLang();
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-rights mono">{t.footer.rights.replace('{year}', year)}</p>

        <nav className="footer-links mono" aria-label={t.a11y.primaryNav}>
          <Link to={`/${lang}/cv`}>{t.footer.cv}</Link>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight width={12} height={12} />
          </a>
          <a href={`mailto:${t.contact.mail}`}>{t.contact.mail}</a>
        </nav>
      </div>
    </footer>
  );
}
