import { useEffect, useState } from 'react';
import { site } from '../data/site';
import { useLang } from '../i18n/lang';
import CopyEmailButton from './CopyEmailButton';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';

const formatClockParts = () => {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date());
  const [hours, minutes] = formatted.split(':');
  return { hours, minutes };
};

export default function Contact() {
  const { t } = useLang();
  const [clock, setClock] = useState(null);

  useEffect(() => {
    const sync = () => setClock(formatClockParts());
    const frame = window.requestAnimationFrame(sync);
    const id = window.setInterval(sync, 15000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(id);
    };
  }, []);

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-kicker">
          <span className="eyebrow">{t.contact.index}</span>
          <span className="eyebrow">{t.contact.title}</span>
        </div>

        <Reveal as="div" className="contact-grid">
          <div>
            <h2 className="contact-heading">{t.contact.heading}</h2>
            <p className="contact-body">{t.contact.body}</p>
          </div>

          <div className="contact-card">
            <div className="contact-mail-wrap">
              <a className="contact-mail" href={`mailto:${t.contact.mail}`}>
                {t.contact.mail}
                <ArrowUpRight width={20} height={20} />
              </a>
              <CopyEmailButton />
            </div>

            <dl className="contact-facts">
              <div>
                <dt>{t.contact.github}</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noreferrer">
                    {site.githubHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{t.contact.clock}</dt>
                <dd className="mono contact-clock">
                  {clock ? (
                    <>
                      {clock.hours}
                      <span className="clock-colon" aria-hidden="true">
                        :
                      </span>
                      {clock.minutes} GMT+7
                    </>
                  ) : (
                    '--:-- GMT+7'
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
