import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0">
            <a href="#hero" className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
              CJ
            </a>
            <p className="mt-2 max-w-md">
              Front-End Developer & Designer crafting beautiful, user-friendly web experiences.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-4 mb-4">
              <a
                href="mailto:remediochristinejoy@gmail.com"
                className="p-2 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://github.com/ChristineJoyRemedio"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/christinejoyremedio"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-secondary-50 dark:hover:bg-secondary-900/20 transition-colors"
            >
              <ArrowUp size={16} /> Back to top
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Christine Joy Remedio. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li>
                <a href="#" className="hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
