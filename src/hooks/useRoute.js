import { useEffect, useState } from 'react';

function readHash() {
  const value = window.location.hash.replace(/^#/, '').split('?')[0];
  return value === '/projects' ? '/projects' : '/';
}

export function useRoute() {
  const [route, setRoute] = useState(readHash);

  useEffect(() => {
    const onChange = () => setRoute(readHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
