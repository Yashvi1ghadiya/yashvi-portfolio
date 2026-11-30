import { useEffect, useState } from 'react';

export default function Navbar({ route }) {
  const [open, setOpen] = useState(false);
  // const [theme, setTheme] = useState(() => {
  //   const saved = window.localStorage.getItem('theme');
  //   return saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  // });

  // useEffect(() => {
  //   document.documentElement.dataset.theme = theme;
  //   window.localStorage.setItem('theme', theme);
  // }, [theme]);

  useEffect(() => setOpen(false), [route]);

  return (
    <header className="topbar">
      <a className="wordmark" href="#/">yashvi<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
      <nav className={`nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
        <a href="#/" className={route === '/' ? 'active' : ''} onClick={() => setOpen(false)}>about</a>
        <a href="#/projects" className={route === '/projects' ? 'active' : ''} onClick={() => setOpen(false)}>projects</a>
      </nav>
      {/* <button className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? '☼' : '◐'}
      </button> */}
    </header>
  );
}
