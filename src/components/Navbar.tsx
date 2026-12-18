import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { id: 'hero',       label: 'Home'       },
  { id: 'current-role', label: 'Current Role' },
  { id: 'about',      label: 'About'      },
  { id: 'services',   label: 'What I Do'  },
  { id: 'skills',     label: 'Skills'     },
  { id: 'projects',   label: 'Projects'   },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact'    },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const navRef = useRef<HTMLElement>(null);

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape, outside tap, or when the screen widens to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <nav
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] ${
        solid
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300 ${
          solid ? 'py-2' : 'py-3 sm:py-4'
        }`}
      >
        <a
          href="#hero"
          className="whitespace-nowrap text-2xl md:text-3xl font-bold hover:text-teal-400 text-primary-600 dark:text-primary-400 transition-colors"
        >
          CJ Remedio
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <ul className="flex gap-5 xl:gap-6">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative py-2 font-medium text-base xl:text-lg transition-colors hover:text-teal-400 dark:hover:text-secondary-400 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-secondary-500 after:transition-all ${
                    active === id
                      ? 'text-secondary-600 dark:text-secondary-400 after:w-full'
                      : 'text-gray-700 dark:text-gray-300 after:w-0'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>

        {/* Mobile / tablet controls */}
        <div className="flex items-center lg:hidden gap-2">
          <ThemeToggle />
          <button
            className="w-11 h-11 inline-flex items-center justify-center rounded-md focus:outline-none focus:ring-2 focus:ring-secondary-500"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <X className="w-6 h-6 text-gray-800 dark:text-gray-200" />
            ) : (
              <Menu className="w-6 h-6 text-gray-800 dark:text-gray-200" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown: scrolls on short (landscape) screens */}
      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain border-t border-gray-100 dark:border-gray-800 animate-slide-down"
        >
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`block px-6 py-3.5 border-b border-gray-100 dark:border-gray-800 last:border-none transition-colors hover:bg-secondary-50 dark:hover:bg-secondary-900/20 ${
                active === id
                  ? 'text-secondary-600 dark:text-secondary-400 font-semibold'
                  : 'text-gray-700 dark:text-gray-300'
              }`}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
