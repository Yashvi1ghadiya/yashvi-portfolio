import { useEffect, useState } from 'react';
import Contact from '../components/Contact';
import InfoRow from '../components/InfoRow';
import LineArt from '../components/LineArt';
import LoadingBars from '../components/LoadingBars';
import SkillGrid from '../components/SkillGrid';
import Terminal from '../components/Terminal';
import { education, profile } from '../data/content';
import IllustrationSection from '../components/IllustrationSection';
import CuriositySection from '../components/CuriositySection';
import DevRunner from '../components/DevRunner';

const tags = ['web apps', 'rest apis', 'react', '.net', 'node.js', 'clean ui', 'side projects'];
const phrases = ['building clean apis', 'shipping react ui', 'untangling data models', 'reading docs properly'];

export default function Home() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState('');

  useEffect(() => {
    const full = phrases[phraseIndex % phrases.length];
    let position = 0;
    let timeout;
    const interval = window.setInterval(() => {
      position += 1;
      setTyped(full.slice(0, position));
      if (position >= full.length) {
        window.clearInterval(interval);
        timeout = window.setTimeout(() => setPhraseIndex((current) => current + 1), 1700);
      }
    }, 70);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [phraseIndex]);

  return (
    <>
      <section className="hero-block" id="home">
        <div className="hero-copy">
          <h1>code. build. ship. <span className="accent">repeat.</span></h1>
          <p>welcome to my corner of code — clean interfaces, solid apis, and the occasional debugging story.</p>
          <p className="typing-line">&gt; currently {typed}<span className="caret" /></p>
        </div>
        {/* <LineArt /> */}
        <DevRunner/>
      </section>

      <hr />

      <section className="section-block" id="about">
        <h2>a little about me</h2>
        <p>hi, i'm <span className="accent">Yashvi</span> — full-stack developer.</p>
        <p>{profile.about[0]}</p>
        <p>{profile.about[1]}</p>
      </section>

      <hr />

      <section className="section-block">
        <h2>the toolkit</h2>
        <SkillGrid />
      </section>

      <hr />

      <hr />

      <CuriositySection />

      <hr />
       {/* <IllustrationSection /> */}

      <section className="section-block">
        <h2>poke around</h2>
        <p className="terminal-note">a tiny terminal. try a command — it actually works.</p>
        <Terminal />
      </section>

      <hr />

      <section className="section-block prose-block">
        <h2>the short version</h2>
        <InfoRow mark="yg" title="Yashvi" text="developer who likes turning rough ideas into working products. frontend, backend, and the boring-in-a-good-way parts between them." />
        <InfoRow mark="{ }" title="What i like" text="clean architecture, useful side projects, and small tools that make a task quicker than it was yesterday." />
        <InfoRow mark="now" title="Right now" text="open to full-stack roles and projects where thoughtful ui and dependable apis matter." />
        {education.map((item) => (
          <InfoRow key={item.school} mark="edu" title={item.school} meta="2024 – 28" text={`${item.qualification} — ${item.detail}`} />
        ))}
      </section>

      <hr />

      <div className="tags">
        {tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>

      {/* <LoadingBars /> */}
      <Contact />
    </>
  );
}
