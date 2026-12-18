import { Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { CopyEmailButton } from '../components/CopyEmailButton';

const EMAIL = 'remediochristinejoy@gmail.com';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello CJ, reaching out from your portfolio')}`;

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-800 px-4 sm:px-6">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary-700 dark:text-secondary-400 mb-3">Get in touch</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 text-balance">
            Let's build something people{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-500 dark:from-primary-400 dark:to-secondary-300 bg-clip-text text-transparent">
              love to use
            </span>
            .
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Whether you have a question, an opportunity or just want to say hi, my inbox is always open.
          </p>
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-5 py-3 rounded-2xl sm:rounded-full bg-secondary-50 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-200 text-sm sm:text-base">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <MapPin size={18} className="shrink-0" /> Auckland, New Zealand · NZ permanent resident
            </span>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
            <a
              href={MAILTO}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3 rounded-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white font-semibold shadow-lg shadow-primary-600/20 transition-colors"
            >
              <Mail size={18} /> Email me
            </a>
            <CopyEmailButton email={EMAIL} />
            <a
              href="https://linkedin.com/in/christinejoyremedio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3 rounded-full border border-secondary-200 dark:border-gray-700 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-gray-800 font-semibold transition-colors"
            >
              <Linkedin size={18} /> Connect on LinkedIn
            </a>
          </div>
          <p className="mt-6 text-gray-600 dark:text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Open to part-time, casual, contract, fixed-term, remote, hybrid and permanent IT opportunities.
            Professional references available on request.
          </p>
        </div>

        <div className="w-full max-w-3xl mx-auto flex flex-col justify-center items-center bg-white dark:bg-gray-900 shadow-sm p-6 sm:p-8 md:p-10 rounded-lg">
          <h3 className="py-2 text-xl font-semibold text-gray-900 dark:text-white mb-6 sm:mb-10 text-center">Contact Information</h3>

          <div className="space-y-6 sm:space-y-10 min-w-0 max-w-full">
            <div className="flex items-start min-w-0">
              <Mail className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4 shrink-0" />
              <div className="min-w-0">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</h4>
                <a
                  href={MAILTO}
                  className="break-words [overflow-wrap:anywhere] text-sm xs:text-base text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                >
                  remediochristinejoy@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start min-w-0">
              <Linkedin className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4 shrink-0" />
              <div className="min-w-0">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">LinkedIn</h4>
                <a
                  href="https://linkedin.com/in/christinejoyremedio"
                  target="_blank"
                  rel="noreferrer"
                  className="break-words [overflow-wrap:anywhere] text-sm xs:text-base text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
                >
                  linkedin.com/in/christinejoyremedio
                </a>
              </div>
            </div>

            <div className="flex items-start min-w-0">
              <Github className="w-6 h-6 text-secondary-600 dark:text-secondary-400 mt-1 mr-4 shrink-0" />
              <div className="min-w-0">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub</h4>
                <a
                  href="https://github.com/ChristineJoyRemedio"
                  target="_blank"
                  rel="noreferrer"
                  className="break-words [overflow-wrap:anywhere] text-sm xs:text-base text-gray-900 dark:text-white hover:text-secondary-600 dark:hover:text-secondary-400 transition-colors"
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



