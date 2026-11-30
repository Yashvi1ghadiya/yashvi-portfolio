export default function InfoRow({ mark, title, meta, text }) {
  return (
    <div className="info-row">
      <span className="info-mark" aria-hidden="true">{mark}</span>
      <div>
        <h3>{title}{meta && <span className="info-meta">{meta}</span>}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}
