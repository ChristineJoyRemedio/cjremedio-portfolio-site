import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#hero" className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
              CJ
            </a>
            <p className="mt-2 max-w-md mx-auto md:mx-0">
              ICT graduate and SaaS co-founder focused on product design, software testing and intuitive, accessible web experiences.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex gap-2 mb-4">
              <a
                href="mailto:remediochristinejoy@gmail.com"
                className="p-3 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://github.com/ChristineJoyRemedio"
                target="_blank"
                rel="noreferrer"
                className="p-3 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/christinejoyremedio"
                target="_blank"
                rel="noreferrer"
                className="p-3 text-gray-700 hover:text-secondary-600 dark:text-gray-400 dark:hover:text-secondary-400 transition-colors"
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

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center md:text-left">
          <p>© {new Date().getFullYear()} Christine Joy Remedio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
