import { Navbar } from './components/Navbar';
import { useEffect } from 'react';
import { Hero } from './sections/Hero';
import { CurrentRole } from './sections/CurrentRole';
import { HowIBuild } from './sections/HowIBuild';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Testimonials } from './sections/Testimonials';
import { Blog } from './sections/Blog';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';

export default function App() {
  // Gently fade sections in as they scroll into view.
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('main > section:not(#hero) > div');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );
    targets.forEach((el) => {
      // Content already on screen at load stays visible; only content below the fold animates.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CurrentRole />
        <About />
        <Services />
        <HowIBuild />
        <Skills />
        <Projects />
        <Experience />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
