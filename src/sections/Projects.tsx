import { useMemo, useState } from 'react';
import { Award, ExternalLink, Github, PlayCircle } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  /** Screenshot in /public. Without one, the card shows a styled placeholder. */
  image?: string;
  url?: string;
  /** Label for the live link, e.g. "Partial demo". Defaults to "Live site". */
  urlLabel?: string;
  /** Show a play icon when the link is a video. */
  isVideo?: boolean;
  /** Only link public repos: private ones show visitors a 404. */
  github?: string;
  badge?: string;
  /** 'live' shows a green status badge; default is an award badge. */
  badgeType?: 'award' | 'live';
  tags: string[];
};

const projects: Project[] = [
  {
    title: 'mymg.app',
    description:
      'Live New Zealand SaaS booking platform for appointment-based businesses. As co-founder, I lead the product, UI/UX, testing and the team behind it.',
    image: '/mymg-app.jpg',
    url: 'https://mymg.app/',
    urlLabel: 'Visit site',
    badge: 'Live · Co-founded by me',
    badgeType: 'live',
    tags: ['Product Design', 'UI/UX', 'Manual Testing', 'AI-Directed Development'],
  },
  {
    title: 'Trovellar',
    description:
      'Travel journal web app. Contributed UI layout, manual feature testing, navigation and form validation, plus usability feedback during iterative refinement.',
    image: '/Trovellar App.jpg',
    tags: ['UI/UX', 'Manual Testing'],
  },
  {
    title: 'Web-Based Property Management System',
    description: 'University capstone project: a web-based property management system for a residential subdivision, with an interactive map of properties, reservations, events and user management.',
    image: '/CJ Property Management System.jpg',
    url: 'https://youtu.be/n6ocFV5AKSI',
    urlLabel: 'Watch demo',
    isVideo: true,
    github: 'https://github.com/ChristineJoyRemedio/Web-Based-Property-Management-System',
    badge: 'Nominated for Best Capstone Project',
    tags: ['PHP', 'JavaScript', 'HTML/CSS'],
  },
  {
    title: 'MyPGC',
    description:
      'An independent professional growth platform for teachers. It helps kaiako capture inquiry goals, write inquiry plans and keep evidence in one connected place.',
    image: '/CJ MyPGC.jpg',
    url: 'https://mypgc.app/',
    urlLabel: 'Visit site',
    badge: 'Live beta',
    badgeType: 'live',
    tags: ['Product Design'],
  },
  {
    title: 'Netflix-inspired App',
    description: 'Practice project built with React, Firebase and Styled Components.',
    image: '/CJ Netflix Clone.jpg',
    url: 'https://cjnetflixclone.web.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjnetflixclone',
    tags: ['React', 'Firebase', 'Tailwind CSS', 'Styled Components'],
  },
  {
    title: 'Airbnb-inspired App',
    description: 'Practice project built with Next.js, Tailwind CSS and Mapbox.',
    image: '/CJ Airbnb Clone.jpg',
    url: 'https://cjairbnbclone.vercel.app/',
    github: 'https://github.com/ChristineJoyRemedio/cjairbnbclone',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Mapbox'],
  },
  {
    title: 'LinkedIn-inspired App',
    description: 'Practice project built with React, Redux and Firebase.',
    image: '/CJ LinkedIn Clone.jpg',
    url: 'https://cjlinkedinclone.web.app/',
    tags: ['React', 'Redux', 'Firebase', 'Tailwind CSS'],
  },
  {
    title: 'Amazon-inspired App',
    description: 'Practice project. Partial demo: the header, search bar and navigation are live.',
    image: '/CJ Amazon Clone.jpg',
    url: 'https://cjamazonclone.vercel.app/',
    urlLabel: 'Partial demo',
    tags: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Spotify-inspired App',
    description: 'Front-end practice project.',
    github: 'https://github.com/ChristineJoyRemedio/cjspotifyclone',
    tags: ['JavaScript', 'HTML/CSS'],
  },
  {
    title: 'Stepping Stone - Children App',
    description: 'A layout design for a children app project.',
    image: '/CJ Stepping Stone.jpg',
    tags: ['JavaScript', 'HTML/CSS'],
  },
  {
    title: 'This Portfolio',
    description: 'Responsive React and Tailwind CSS site with dark mode, deployed via Vercel.',
    image: '/CJ Portfolio 2025.jpg',
    url: 'https://cjremedio-portfolio2025.vercel.app/',
    github: 'https://github.com/ChristineJoyRemedio/CJRemedio-Portfolio-2025',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
];

function Placeholder({ title }: { title: string }) {
  const initials = title
    .replace(/[^A-Za-z ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 via-secondary-100 to-primary-200 dark:from-primary-950 dark:via-secondary-950 dark:to-gray-900"
    >
      <span className="text-5xl md:text-6xl font-extrabold tracking-tight text-primary-700/70 dark:text-primary-300/70">{initials}</span>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter buttons come from tags used by two or more projects, most common first.
  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    const common = [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([t]) => t);
    return ['All', ...common];
  }, []);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-16 md:py-20 bg-white dark:bg-gray-900 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">Projects</h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-6 md:mb-8">
            Product work, study and practice projects covering responsive UI, API integration, routing and Git.
          </p>

          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by technology">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`min-h-11 px-4 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-secondary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden animate-fade-in"
            >
              <div className="aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    decoding="async"
                    width={960}
                    height={600}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Placeholder title={project.title} />
                )}
              </div>
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">{project.title}</h3>
                {project.badge && project.badgeType === 'live' && (
                  <p className="inline-flex items-center gap-1.5 self-start mb-3 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" /> {project.badge}
                  </p>
                )}
                {project.badge && project.badgeType !== 'live' && (
                  <p className="inline-flex items-center gap-1.5 self-start mb-3 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                    <Award size={14} /> {project.badge}
                  </p>
                )}
                <p className="text-gray-600 dark:text-gray-300 text-base mb-4">{project.description}</p>
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-secondary-50 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {(project.url || project.github) && (
                  <div className="mt-auto flex flex-wrap gap-3">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white text-sm font-semibold transition-colors"
                        aria-label={`${project.urlLabel ?? 'Live site'}: ${project.title}`}
                      >
                        {project.isVideo ? <PlayCircle size={16} /> : <ExternalLink size={16} />} {project.urlLabel ?? 'Live site'}
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-semibold transition-colors"
                        aria-label={`Source code for ${project.title} on GitHub`}
                      >
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
