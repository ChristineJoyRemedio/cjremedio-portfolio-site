import { ArrowDown } from 'lucide-react';

type Props = {
  href: string;
  className?: string;
};

/** Bouncing "scroll to next section" button. Scales with screen size and respects reduced motion. */
export function ScrollDownButton({ href, className = '' }: Props) {
  return (
    <a
      href={href}
      aria-label="Scroll down"
      className={`motion-safe:animate-bounce inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full shadow-lg border-2 border-emerald-100 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 text-primary-600 dark:text-gray-300 hover:bg-teal-300 hover:text-white dark:hover:text-primary-400 transition-colors ${className}`}
    >
      <ArrowDown className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" strokeWidth={3} />
    </a>
  );
}
