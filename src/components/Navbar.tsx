import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { id: 'hero',       label: 'Home'       },
  { id: 'about',      label: 'About'      },
  { id: 'services',   label: 'Services'   },
  { id: 'projects',   label: 'Projects'   },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact'    },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#hero"
          className="text-2xl md:text-3xl font-bold hover:text-teal-400 text-primary-600 dark:text-primary-400 transition-colors"
        >
          CJ Remedio
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-gray-700 dark:text-gray-300 hover:text-teal-400 dark:hover:text-secondary-400 font-medium text-base md:text-lg transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>

        {/* Mobile view */}
        <div className="flex items-center md:hidden space-x-4">
          <ThemeToggle />
          <button
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary-500"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <X className="w-6 h-6 text-gray-800 dark:text-gray-200" />
            ) : (
              <Menu className="w-6 h-6 text-gray-800 dark:text-gray-200" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-inner animate-slide-down">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="block px-6 py-3 border-b border-gray-100 dark:border-gray-800 last:border-none text-gray-700 dark:text-gray-300 hover:bg-secondary-50 dark:hover:bg-secondary-900/20 transition-colors"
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
