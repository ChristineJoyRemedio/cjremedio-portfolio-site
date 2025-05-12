import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 flex flex-col justify-center items-center bg-white dark:bg-gray-900 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">Get In Touch</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>
        </div>

        <div className="py-10 max-w-3xl mx-auto flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
          <h3 className="py-2 text-xl font-semibold text-gray-900 dark:text-white mb-10 text-center">Contact Information</h3>

          <div className="space-y-10">
            <div className="flex items-start">
              <Mail className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4" />
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</h4>
                <a
                  href="mailto:remediochristinejoy@gmail.com"
                  className="text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                >
                  remediochristinejoy@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <Linkedin className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4" />
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">LinkedIn</h4>
                <a
                  href="https://linkedin.com/in/christinejoyremedio"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                >
                  linkedin.com/in/christinejoyremedio
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <Github className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4" />
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub</h4>
                <a
                  href="https://github.com/ChristineJoyRemedio"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                >
                  github.com/ChristineJoyRemedio
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



