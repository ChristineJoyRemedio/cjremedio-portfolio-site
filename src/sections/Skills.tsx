import { Bug, Code, Sparkles, Terminal, Users } from 'lucide-react';
import { ScrollDownButton } from '../components/ScrollDownButton';

const skillGroups = [
  {
    category: 'Software Testing',
    icon: <Bug className="w-6 h-6" />,
    items: [
      'AI-driven automated testing',
      'Manual functional testing',
      'UI & usability testing',
      'Test case design',
      'Issue reproduction',
      'Test documentation',
      'Bug documentation',
      'User flow & edge case review',
      'Regression testing awareness',
    ],
  },
  {
    category: 'Web Development',
    icon: <Code className="w-6 h-6" />,
    items: ['Angular', 'PrimeNG', 'Tailwind CSS', 'React', 'JavaScript', 'HTML/CSS', 'React Router', 'API integration'],
  },
  {
    category: 'AI-Directed Development',
    icon: <Sparkles className="w-6 h-6" />,
    items: [
      'Directing AI agents to build features end to end',
      'Writing clear briefs, requirements & acceptance criteria',
      'Reviewing & testing AI-generated code',
      'Claude / Claude Code: building, prototyping, testing & troubleshooting',
      'OpenAI Codex: implementation & code review',
      'ChatGPT: brainstorming & idea evaluation',
    ],
  },
  {
    category: 'Systems & Tools',
    icon: <Terminal className="w-6 h-6" />,
    items: ['Supabase', 'Stripe Connect', 'Git/GitHub', 'VS Code', 'Vercel', 'Firebase', 'Figma', 'Canva', 'Microsoft Office', 'WordPress'],
  },
  {
    category: 'Product & Support',
    icon: <Users className="w-6 h-6" />,
    items: [
      'Requirements documentation',
      'Responsive design',
      'Application configuration',
      'Customer onboarding',
      'Data migration support',
      'End-user communication',
    ],
  },
];

const technologies = {
  Development: ['Angular', 'PrimeNG', 'React', 'React Router', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'REST APIs'],
  Platforms: ['Supabase', 'Stripe Connect', 'Firebase', 'Vercel', 'Git', 'GitHub', 'WordPress', 'Squarespace', 'Figma', 'Canva'],
  'AI Tools': ['Claude', 'Claude Code', 'OpenAI Codex', 'ChatGPT'],
  'Previously worked with': ['TypeScript', 'Next.js', 'Redux', 'Node.js', 'Express', 'MongoDB'],
};

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-20 flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-800 px-4 sm:px-6">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">Skills & Expertise</h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
            A mix of hands-on testing, front-end development and product work, shaped by building and supporting a real SaaS platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-5 sm:p-6 animate-fade-in"
            >
              <div className="flex items-center mb-5">
                <div className="p-3 sm:p-4 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg mr-4">
                  {group.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{group.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm md:text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-8 md:mb-10">
            Technologies I've Worked With
          </h3>

          <div className="space-y-6 mb-5">
            {Object.entries(technologies).map(([group, techs]) => (
              <div key={group}>
                <p className="text-sm font-semibold uppercase tracking-widest text-secondary-700 dark:text-secondary-400 mb-3">{group}</p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 text-sm sm:text-base rounded-full shadow-sm border border-gray-200 dark:border-gray-700 hover:border-secondary-300 dark:hover:border-secondary-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ScrollDownButton href="#projects" className="mt-6" />
    </section>
  );
}
