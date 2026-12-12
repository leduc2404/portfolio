import { Link } from 'react-router-dom';
import { capabilities } from '../data/capabilities';
import { record } from '../data/record';
import { workBySlug } from '../data/work';
import { useLang } from '../i18n/lang';
import { ArrowUpRight, FileText } from './Icons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function Profile() {
  const { lang, t } = useLang();

  return (
    <section className="section" id="profile">
      <div className="container">
        <SectionHead title={t.profile.title} />

        <Reveal as="div" className="profile-manifest-lead">
          <div className="profile-copy">
            <p className="profile-lede">{t.profile.p1}</p>
            <p>{t.profile.p2}</p>
          </div>
          <div className="profile-cv-cta">
            <Link className="btn-secondary" to={`/${lang}/cv`}>
              <FileText width={14} height={14} />
              {t.profile.cvLink}
              <ArrowUpRight width={14} height={14} />
            </Link>
          </div>
        </Reveal>

        <Reveal as="div" className="cap-block">
          <h3 className="cap-heading">{t.profile.capTitle}</h3>
          <ul className="cap-list">
            {capabilities.map((cap) => {
              const evidence = workBySlug(cap.evidence);

              return (
                <li className="cap-row" key={cap.id}>
                  <h4>{cap.title[lang]}</h4>
                  <div className="cap-detail">
                    <ul className="tag-inline">
                      {cap.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                    <p className="cap-note">{cap.note[lang]}</p>
                  </div>
                  {evidence ? (
                    <Link className="cap-link" to={`/${lang}/work/${evidence.slug}`}>
                      <span className="mono">{evidence.code}</span>
                      <span>{evidence.title}</span>
                      <ArrowUpRight width={13} height={13} />
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal as="div" className="profile-record" id="record">
          <div className="profile-record-head">
            <div>
              <h3 className="cap-heading">{t.record.title}</h3>
              <p className="record-intro">{record.intro[lang]}</p>
            </div>
            <p className="record-updated mono">
              {t.record.updated} {record.updated}
            </p>
          </div>

          <div className="record-figures">
            {record.programs.map((program) => {
              const linkedCase = workBySlug(program.id);

              return (
                <div className="record-figure" key={program.id}>
                  <p className="record-value">{program.value}</p>
                  <p className="record-label">{program.label[lang]}</p>
                  <p className="record-note">{program.note[lang]}</p>
                  {linkedCase ? (
                    <Link className="record-link mono" to={`/${lang}/work/${linkedCase.slug}`}>
                      {linkedCase.code} · {t.record.inspectCase}
                      <ArrowUpRight width={12} height={12} />
                    </Link>
                  ) : null}
                </div>
              );
            })}
          </div>

          <p className="note">{record.footnote[lang]}</p>
        </Reveal>
      </div>
    </section>
  );
}
