import { useEffect, useRef, useState } from 'react';
import { hasEmail, profile, skills } from '../data/content';

const bootLines = [{ type: 'sys', text: "welcome. type 'help' to look around." }];

const helpText = [
  'available commands:',
  '  about     — what i do',
  '  skills    — full tech list',
  '  projects  — open the projects page',
  '  contact   — jump to contact',
  '  clear     — wipe the screen'
].join('\n');

const aboutText = 'full-stack developer. react interfaces, .net/node apis, and the databases behind them.';
const contactText = hasEmail ? `email: ${profile.email}` : 'contact links are still placeholders — add them in src/data/content.js';
const skillsText = skills.map((group) => `${group.group}: ${group.items.join(', ')}`).join('\n');

function responseFor(command) {
  if (command === 'help') return helpText;
  if (command === 'about') return aboutText;
  if (command === 'skills') return skillsText;
  if (command === 'contact') return contactText;
  return `command not found: ${command}. try 'help'.`;
}

export default function Terminal() {
  const [lines, setLines] = useState(bootLines);
  const [value, setValue] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  const push = (command, text) => {
    setLines((current) => [...current, { type: 'input', text: `$ ${command}` }, { type: 'out', text }]);
  };

  const run = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === 'clear') {
      setLines([]);
      setValue('');
      return;
    }

    if (command === 'projects') {
      push(command, 'opening projects ↗');
      setValue('');
      window.setTimeout(() => { window.location.hash = '/projects'; }, 350);
      return;
    }

    if (command === 'contact') {
      push(command, 'jumping to contact ↓');
      setValue('');
      window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 200);
      return;
    }

    push(command, responseFor(command));
    setValue('');
  };

  return (
    <div className="terminal">
      <div className="terminal-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="terminal-body" ref={scrollRef}>
        {lines.map((line, index) => (
          <p className={`terminal-line ${line.type}`} key={`${index}-${line.text}`}>{line.text}</p>
        ))}
        <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); run(value); }}>
          <label htmlFor="terminal-input">$</label>
          <input id="terminal-input" value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" spellCheck="false" placeholder="type help" />
          <button type="submit">run</button>
        </form>
        <div className="terminal-hints">
          {['help', 'skills', 'projects', 'contact'].map((hint) => (
            <button type="button" key={hint} onClick={() => run(hint)}>{hint}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
