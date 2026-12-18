import { Bug, Layout, Sparkles, Users } from 'lucide-react';
import { ScrollDownButton } from '../components/ScrollDownButton';

const services = [
  {
    icon: <Bug size={40} />,
    title: 'Software Testing',
    desc: 'AI-driven automated testing, hands-on manual testing and team testing, all documented, plus issue reproduction and bug reports.',
  },
  {
    icon: <Layout size={40} />,
    title: 'UI/UX & Front-End',
    desc: 'Responsive, accessible interfaces, from user flows and layouts to Angular, React and Tailwind CSS builds.',
  },
  {
    icon: <Sparkles size={40} />,
    title: 'AI-Directed Development',
    desc: 'I direct AI coding agents like Claude Code and Codex to build front-end and some backend features, then review, test and refine every change.',
  },
  {
    icon: <Users size={40} />,
    title: 'Product & Support',
    desc: 'Requirements, onboarding, data migration and clear communication that helps people actually use the product.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white dark:bg-gray-900 px-4 sm:px-6 flex flex-col justify-center items-center">
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12">What I Do</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((s) => (
            <div key={s.title} className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-secondary-600 dark:text-secondary-400 mb-6 flex justify-center">{s.icon}</div>
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-3">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <ScrollDownButton href="#how-i-build" />
    </section>
  );
}
