import { Link } from 'react-router-dom';
import { record } from '../data/record';
import { workBySlug } from '../data/work';
import { useLang } from '../i18n/lang';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function OperatingRecord() {
  const { lang, t } = useLang();

  return (
    <section className="section" id="record">
      <div className="container">
        <SectionHead index={t.record.index} title={t.record.title} note={t.record.note} />

        <Reveal as="div" className="record-figures">
          {record.programs.map((program) => {
            const linkedCase = workBySlug(program.id);

            return (
              <div className="record-figure" key={program.id}>
                <p className="record-value">{program.value}</p>
                <p className="record-label">{program.label[lang]}</p>
                <p className="record-note">{program.note[lang]}</p>
                {linkedCase ? (
                  <Link className="record-link mono" to={`/${lang}/work/${linkedCase.slug}`}>
                    {t.record.inspectCase}
                    <ArrowUpRight width={12} height={12} />
                  </Link>
                ) : null}
              </div>
            );
          })}
        </Reveal>

        <div className="record-foot">
          <p className="note">{record.footnote[lang]}</p>
          <p className="record-updated mono">
            {t.record.updated} {record.updated}
          </p>
        </div>
      </div>
    </section>
  );
}
