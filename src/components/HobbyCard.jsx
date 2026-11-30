function Doodle({ kind }) {
  if (kind === 'painting') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 30 26 10l6 6L12 36l-6 2z" />
        <path d="m26 10 4-6 8 8-6 4" />
      </svg>
    );
  }
  if (kind === 'crochet') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="13" />
        <path d="M8 27c8-2 14-8 18-16M13 31c6-4 10-10 12-17M29 29c-1-6-4-11-9-16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="m20 3 4 13 13 4-13 4-4 13-4-13L3 20l13-4z" />
    </svg>
  );
}

export default function HobbyCard({ hobby, index }) {
  return (
    <article className="hobby-card" data-reveal>
      <span className="hobby-number">0{index + 1}</span>
      <Doodle kind={hobby.title.toLowerCase()} />
      <h3>{hobby.title}</h3>
      <p>{hobby.text}</p>
    </article>
  );
}
