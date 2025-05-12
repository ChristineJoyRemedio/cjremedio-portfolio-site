import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Trovellar App',
    description: 'A travel social media application with interactive maps.',
    image: '/Trovellar App.png',
    url: 'https://trovellar.com/',
    github: 'https://trovellar.com/',
    tags: []
  },
  {
    title: 'Netflix Clone',
    description: 'A Netflix clone built with React, Firebase, and Styled Components.',
    image: '/CJ Netflix Clone.png',
    url: 'https://cjnetflixclone.web.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjnetflixclone',
    tags: ['React', 'Firebase', 'Tailwind CSS','Styled Components']
  },
  {
    title: 'Airbnb Clone',
    description: 'An Airbnb clone built with Next.js, Tailwind CSS, and Mapbox.',
    image: '/CJ Airbnb Clone.png',
    url: 'https://cjairbnbclone.vercel.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjairbnbclone',
    tags: ['Next.js', 'Tailwind CSS', 'Tailwind CSS', 'Mapbox']
  },
  {
    title: 'LinkedIn Clone',
    description: 'A LinkedIn clone built with React, Redux, and Firebase.',
    image: '/CJ LinkedIn Clone.png',
    url: 'https://cjlinkedinclone.web.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjlinkedinclone',
    tags: ['React', 'Redux', 'Tailwind CSS', 'Firebase']
  },
  {
    title: 'Amazon Clone',
    description: 'An Amazone clone built with React, Redux, and Firebase.',
    image: '/CJ Amazon Clone.png',
    url: 'https://cjamazonclone.vercel.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjamazonclone',
    tags: ['React', 'Node.js', 'Tailwind CSS','MongoDB']
  },
  
   {
    title: 'Stepping Stone - Children App',
    description: 'A layout design for a children app project',
    image: '/CJ Stepping Stone.png',
    url: '#',
    github: 'https://github.com/ChristineJoyRemedio',
    tags: ['Javascript', 'HTML', 'CSS']
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'React', 'Next.js', 'Tailwind CSS', 'Firebase'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.tags.some(tag => tag === activeFilter));

  return (
    <section id="projects" className="py-15 bg-gray-50 dark:bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">Projects</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Check out some of my recent work. I've built these projects to showcase my skills and explore new technologies.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-secondary-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden animate-fade-in"
            >
              <div className="relative group h-48 md:h-56 lg:h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-t-xl"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-white rounded-full text-gray-900 hover:bg-secondary-50 transition-colors"
                    aria-label="View live site"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-white rounded-full text-gray-900 hover:bg-secondary-50 transition-colors"
                    aria-label="View source code"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

