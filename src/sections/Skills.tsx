import {
  Code,
  Database,
  Terminal,
  Server,
  ArrowDown
} from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    icon: <Code className="w-6 h-6" />,
    items: [
      { name: 'React', level: 80 },
      { name: 'TypeScript', level: 55 },
      { name: 'Next.js', level: 75 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML/CSS', level: 95 },
    ],
  },
  {
    category: 'Backend',
    icon: <Server className="w-6 h-6" />,
    items: [
      { name: 'Node.js', level: 55 },
      { name: 'Firebase', level: 55 },
      { name: 'REST APIs', level: 50 },
    ],
  },
  {
    category: 'Database',
    icon: <Database className="w-6 h-6" />,
    items: [
      { name: 'Firebase Firestore', level: 45 },
    ],
  },
  {
    category: 'Tools & Others',
    icon: <Terminal className="w-6 h-6" />,
    items: [
      { name: 'Git/GitHub', level: 70 },
      { name: 'VS Code', level: 75 },
      { name: 'Figma', level: 60 },
      { name: 'Responsive Design', level: 75 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className=" py-20 mt-2 flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">Skills & Expertise</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            I've worked with a variety of technologies in the web development world.
            Here's an overview of my technical skills and proficiency levels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.category}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 animate-fade-in"
            >
              <div className="flex items-center mb-6">
                <div className="p-4 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg mr-5">
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  {skillGroup.category}
                </h3>
              </div>

              <div className="space-y-4">
                {skillGroup.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700 dark:text-gray-300 font-medium text-base md:text-lg">
                        {skill.name}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 md:h-4">
                      <div
                        className="bg-primary-600 dark:bg-primary-500 h-3 md:h-4 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-10">
            Technologies I've Worked With
          </h3>

          <div className="mb-5 flex flex-wrap justify-center gap-4">
            {[
              'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js',
              'Express', 'MongoDB', 'Firebase', 'Git', 'GitHub', 'Figma',
              'HTML5', 'CSS3', 'JavaScript', 'Redux', 'REST API'
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 md:px-6 md:py-3 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 text-base md:text-lg rounded-full shadow-sm border border-gray-200 dark:border-gray-700 hover:border-secondary-300 dark:hover:border-secondary-700 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
      </div>
        <div className=" mt-10 bottom-auto animate-bounce ">
        <a
          href="#projects"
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

