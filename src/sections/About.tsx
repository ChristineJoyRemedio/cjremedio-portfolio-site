import React from 'react';
import { Code, Palette, Lightbulb, Laptop} from 'lucide-react';

const skills = [
  { name: 'React', icon: <Code className="w-5 h-5" /> },
  { name: 'TypeScript', icon: <Code className="w-5 h-5" /> },
   { name: 'JavaScript', icon: <Code className="w-5 h-5" /> },
  { name: 'Tailwind CSS', icon: <Palette className="w-5 h-5" /> },
  { name: 'UI/UX Design', icon: <Lightbulb className="w-5 h-5" /> },
  { name: 'Responsive Design', icon: <Laptop className="w-5 h-5" /> },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="flex justify-center">
            <img
              src="/ProfilePic.jpg"
              alt="Christine Joy"
              className="w-4/5 aspect-square object-cover rounded-full shadow-xl animate-fade-in border-8 border-y-emerald-200 dark:border-secondary-700"
            />
          </div>
          <div className="animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">About Me</h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              I graduated with a BS in ICT and later graduated as a Qualified ECE teacher—now I'm back doing coding and designing:
              building interactive front-ends with React, Tailwind, and the latest tools.
            </p>
            <p className="mb-6 text-gray-700 dark:text-gray-300">
              When I'm not coding, I sketch, play online games, travel, photograph, and hunt for new design inspirations.
            </p>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 rounded-full text-sm"
                >
                  {skill.icon} {skill.name}
                </span>
              ))}
            </div>
            
          </div>
        </div>
        
      </div>
      
    </section>
  );
}
