import Reveal from './Reveal';

export default function SectionHead({ index, title, note }) {
  return (
    <Reveal as="header" className="section-head">
      <p className="eyebrow section-index">{index}</p>
      <div className="section-head-body">
        <h2 className="section-title">{title}</h2>
        {note ? <p className="section-note">{note}</p> : null}
      </div>
    </Reveal>
  );
}
