import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { useLang } from '../i18n/lang';
import CopyEmailButton from './CopyEmailButton';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';

export default function Contact() {
  const { lang, t } = useLang();

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal as="div" className="contact-grid">
          <div>
            <h2 className="contact-heading">{t.contact.heading}</h2>
            <p className="contact-body">{t.contact.body}</p>
          </div>

          <div className="contact-panel">
            <div className="contact-mail-wrap">
              <a className="contact-mail" href={`mailto:${t.contact.mail}`}>
                {t.contact.mail}
                <ArrowUpRight width={18} height={18} />
              </a>
              <CopyEmailButton />
            </div>

            <dl className="contact-facts">
              <div>
                <dt>{t.contact.github}</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noreferrer">
                    github.com/{site.githubHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{t.nav.cv}</dt>
                <dd>
                  <Link to={`/${lang}/cv`}>leducisme.cv/{lang}/cv</Link>
                </dd>
              </div>
              <div>
                <dt>{t.contact.timezoneLabel}</dt>
                <dd className="mono">{t.contact.timezoneValue}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
