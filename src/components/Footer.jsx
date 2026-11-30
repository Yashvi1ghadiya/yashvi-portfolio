import { hasEmail, hasGithub, hasLinkedin, profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <div className="footer-links">
        {/* {hasGithub && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>}
        {hasLinkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
        {hasEmail && <a href={`mailto:${profile.email}`} aria-label="Email">@</a>} */}
        {/* <a href="/" aria-label="Back to top">↑</a> */}
      </div>
    </footer>
  );
}
