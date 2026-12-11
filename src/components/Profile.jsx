import { Link } from 'react-router-dom';
import { capabilities } from '../data/capabilities';
import { workBySlug } from '../data/work';
import { useLang } from '../i18n/lang';
import { ArrowUpRight, FileText } from './Icons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function Profile() {
  const { lang, t } = useLang();

  const facts = [
    [t.profile.facts.education, t.profile.facts.educationValue],
    [t.profile.facts.focus, t.profile.facts.focusValue],
    [t.profile.facts.base, t.profile.facts.baseValue],
    [t.profile.facts.languages, t.profile.facts.languagesValue],
  ];

  return (
    <section className="section" id="profile">
      <div className="container">
        <SectionHead index={t.profile.index} title={t.profile.title} note={t.profile.note} />

        <Reveal as="div" className="profile-grid">
          <div className="profile-copy">
            <p className="profile-lede">{t.profile.p1}</p>
            <p>{t.profile.p2}</p>
            <div className="profile-cv-cta">
              <Link className="link-arrow" to={`/${lang}/cv`}>
                <FileText width={14} height={14} />
                {t.profile.cvLink}
                <ArrowUpRight width={14} height={14} />
              </Link>
            </div>
          </div>

          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal as="div" className="cap-block" delay={60}>
          <h3 className="cap-heading">{t.profile.capTitle}</h3>
          <ul className="cap-list">
            {capabilities.map((cap) => {
              const evidence = workBySlug(cap.evidence);

              return (
                <li className="cap-row" key={cap.id}>
                  <h4>{cap.title[lang]}</h4>
                  <div className="cap-detail">
                    <p className="cap-tools">{cap.tools.join(' · ')}</p>
                    <p className="cap-note">{cap.note[lang]}</p>
                  </div>
                  {evidence ? (
                    <Link className="cap-link" to={`/${lang}/work/${evidence.slug}`}>
                      {evidence.title}
                      <ArrowUpRight width={13} height={13} />
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
