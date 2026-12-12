import Reveal from './Reveal';

export default function SectionHead({ title, note }) {
  return (
    <Reveal as="header" className="section-head">
      <h2 className="section-title">{title}</h2>
      {note ? <p className="section-note">{note}</p> : null}
    </Reveal>
  );
}
