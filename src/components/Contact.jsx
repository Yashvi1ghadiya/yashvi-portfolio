import { useState } from 'react';
import { hasEmail, hasGithub, hasLinkedin, profile } from '../data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <h2>contact</h2>
      <p>open to roles, projects, and good problems to solve.</p>
      <div className="social-links">
        {hasEmail && <a href={`mailto:${profile.email}`} aria-label="Email">@</a>}
        {hasGithub && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>}
        {hasLinkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
      </div>
      {hasEmail && <button className="copy-email" type="button" onClick={copyEmail}>{copied ? 'copied!' : 'copy email'}</button>}
    </section>
  );
}
