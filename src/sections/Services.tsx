import React from 'react';
import { ArrowDown, Code, Layout, Palette } from 'lucide-react';

const services = [
  {
    icon: <Layout size={40} />,
    title: 'Responsive Design',
    desc: 'Tailwind-powered, mobile-first UIs that look great on any device.',
  },
  {
    icon: <Code size={40} />,
    title: 'Modern JS',
    desc: 'React 18, TypeScript, Vite—fast builds and type safety included.',
  },
  {
    icon: <Palette size={40} />,
    title: 'UI/UX',
    desc: 'Clean, accessible interfaces with attention to detail and polish.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-25 bg-white px-4 flex flex-col justify-center items-center">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12">What I Do</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="p-8 bg-gray-50 dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-secondary-600 dark:text-secondary-400 mb-6 mx-auto">{s.icon}</div>
              <h3 className="text-xl md:text-2xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">{s.desc}</p>
            </div>
          ))}
        </div>
        
      </div>
      <div className="  bottom-auto animate-bounce ">
        <a
          href="#skills"
          className="w-30 h-50 p-4 flex items-center justify-center  
      bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg border-emerald-100 border-2 text-primary-600 dark:text-gray-300 hover:bg-teal-300 hover:text-white dark:hover:text-primary-400 transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown size={100} strokeWidth={5} />
        </a>
      </div>
    </section>
    
  );
}
