import { Github, Linkedin } from 'lucide-react';
import { ScrollDownButton } from '../components/ScrollDownButton';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center items-center bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-800 text-center px-4 sm:px-6 pt-24 pb-28 sm:pb-32"
    >
      <div className="animate-fade-in w-full max-w-5xl">
        <span className="inline-block px-4 py-1 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-300 rounded-full text-sm font-medium mb-4 sm:mb-6">
          Co-founder &amp; Product and Business Operations Lead
        </span>

        <h1 className="text-[clamp(2.25rem,7vw+0.5rem,4.5rem)] leading-[1.1] font-extrabold mb-4 sm:mb-6 text-gray-900 dark:text-white text-balance">
          Hi, I'm <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 dark:from-primary-400 dark:via-primary-300 dark:to-secondary-300 bg-clip-text text-transparent">Christine Joy Remedio</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mb-6 sm:mb-8 mx-auto">
          ICT graduate and SaaS co-founder. I lead product, UI/UX and testing at{' '}
          <a href="https://mymg.app" target="_blank" rel="noreferrer" className="font-semibold text-secondary-700 dark:text-secondary-400 underline-offset-4 hover:underline">mymg.app</a>,
          turning customer feedback into software people find easy to use.
        </p>

        <div className="flex flex-col xs:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
          <a
            href="#projects"
            className="inline-flex items-center justify-center min-h-11 px-8 py-3 bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white rounded-full font-semibold transition-colors"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center min-h-11 px-8 py-3 bg-white dark:bg-gray-800 text-secondary-600 dark:text-secondary-400 border border-secondary-200 dark:border-gray-700 hover:bg-teal-300 hover:text-primary-600 hover:border-secondary-300 dark:hover:border-gray-600 rounded-full font-semibold transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/ChristineJoyRemedio"
            target="_blank"
            rel="noreferrer"
            className="p-2 text-gray-700 hover:text-primary-600 hover:shadow-lg rounded-full hover:bg-teal-100 dark:text-gray-400 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-8 h-8 sm:w-10 sm:h-10" />
          </a>
          <a
            href="https://linkedin.com/in/christinejoyremedio"
            target="_blank"
            rel="noreferrer"
            className="p-2 text-gray-700 hover:text-primary-600 hover:shadow-lg rounded-full hover:bg-teal-100 dark:text-gray-400 dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-8 h-8 sm:w-10 sm:h-10" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2">
        <ScrollDownButton href="#current-role" />
      </div>
    </section>
  );
}
