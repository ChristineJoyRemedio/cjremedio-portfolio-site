import React from 'react';
import { ArrowDown, Github, Linkedin } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-800 text-center px-4"
    >
      <div className="animate-fade-in">
        <span className="inline-block px-4 py-1 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-300 rounded-full text-sm font-medium mb-6">
          Front-End Developer
        </span>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 text-gray-900 dark:text-white">
          Hi, I'm <span className="text-primary-600 dark:text-primary-400">Christine Joy Remedio</span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mb-8 mx-auto">
          Front-End Developer & Designer crafting beautiful, user-friendly web experiences with React, TypeScript, and Tailwind CSS.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="inline-flex items-center px-8 py-3 bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white rounded-full font-semibold transition-colors"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-white dark:bg-gray-800 text-secondary-600 dark:text-secondary-400 border border-secondary-200 dark:border-gray-700 hover:bg-teal-300 hover:text-primary-600 hover:border-secondary-300 dark:hover:border-gray-600 rounded-full font-semibold transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="flex justify-center space-x-4">
          <a
            href="https://github.com/ChristineJoyRemedio"
            target="_blank"
            rel="noreferrer"
            className="p-2 text-gray-700 hover:text-primary-600 hover:shadow-lg rounded-full hover:bg-teal-100 dark:text-gray-400 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={40} />
          </a>
          <a
            href="https://linkedin.com/in/christinejoyremedio"
            target="_blank"
            rel="noreferrer"
            className="p-2 text-gray-700 hover:text-primary-600 hover:shadow-lg rounded-full hover:bg-teal-100 dark:text-gray-400 dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={40} />
          </a>
        </div>
      </div>

      <div className="absolute bottom-2 animate-bounce ">
        <a
          href="#about"
          className="w-50 h-50 p-4 flex items-center justify-center  
      bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg border-emerald-100 border-2 text-primary-600 dark:text-gray-300 hover:bg-teal-300 hover:text-white dark:hover:text-primary-400 transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown size={100} strokeWidth={5} />
        </a>
      </div>
    </section>
  );
}
