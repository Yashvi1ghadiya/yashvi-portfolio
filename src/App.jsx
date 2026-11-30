import { useEffect } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { useRoute } from './hooks/useRoute';
import Home from './pages/Home';
import Projects from './pages/Projects';

export default function App() {
  const route = useRoute();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [route]);

  return (
    <div className="site">
      <Navbar route={route} />
      <main key={route}>{route === '/projects' ? <Projects /> : <Home />}</main>
      <Footer />
    </div>
  );
}
