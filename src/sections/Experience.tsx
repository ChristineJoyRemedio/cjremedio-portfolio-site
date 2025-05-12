import React from 'react';

const experiences = [
  {
    role: 'UX/UI Designer & Tester',
    company: 'Trovellar App - https://trovellar.com/',
    period: 'Sep 2024 – Present',
  },
  {
    role: 'Qualified ECE Teacher',
    company: 'Neemo Childcare Centre',
    period: 'May 2020 – Present',
  },
  {
    role: 'Unqualified ECE Teacher',
    company: 'Real Kids Early Learning Centre',
    period: 'Apr 2019 – August 2021',
  },
  {
    role: 'Freelance Front-End Dev',
    company: 'Floral Muzik NZ',
    period: 'Mar 2021 – Jun 2021',
  },
  // …add more as desired
];

export function Experience() {
  return (
    <section id="experience" className="py-20 mt-10 bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
        <ul className="space-y-8">
          {experiences.map((exp) => (
            <li key={exp.role} className="flex items-start">
              <div className="flex-shrink-0">
                <span className="w-4 h-4 bg-blue-600 rounded-full mt-2 block" />
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <p className="text-gray-600">{exp.company}</p>
                <time className="text-sm text-gray-500">{exp.period}</time>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
