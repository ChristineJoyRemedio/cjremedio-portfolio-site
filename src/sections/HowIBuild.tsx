import { BadgeCheck, ClipboardList, MessageSquareCode, SearchCheck, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: <ClipboardList className="w-6 h-6" />,
    title: 'Understand',
    desc: 'Start from real people: customer feedback, requirements, user flows and the edge cases that trip them up.',
  },
  {
    icon: <MessageSquareCode className="w-6 h-6" />,
    title: 'Direct',
    desc: 'Brief AI coding agents with clear goals, context and acceptance criteria, and steer every decision along the way.',
  },
  {
    icon: <SearchCheck className="w-6 h-6" />,
    title: 'Test',
    desc: 'Test in layers: AI-driven automated testing, my own hands-on manual testing, then testing together with the team, documenting results as I go.',
  },
  {
    icon: <BadgeCheck className="w-6 h-6" />,
    title: 'Refine & approve',
    desc: 'Iterate until it feels right for the user, then approve it for release. At mymg.app, my co-founder does the final ship.',
  },
];

export function HowIBuild() {
  return (
    <section
      id="how-i-build"
      className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-br from-primary-700 via-primary-800 to-secondary-900 text-white"
    >
      {/* Soft decorative glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-secondary-400/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-primary-300/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 text-secondary-200 text-sm font-medium mb-4">
            <Sparkles size={16} /> AI-directed development
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance">How I Build with AI</h2>
          <p className="text-primary-100 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
            AI writes much of the code. I decide what gets built, how it should feel, and whether it's actually good enough to ship.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 hover:bg-white/15 transition-colors"
            >
              <span className="absolute top-4 right-5 text-4xl font-extrabold text-white/15" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="inline-flex p-3 rounded-xl bg-secondary-400/20 text-secondary-200 mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-primary-100">{step.desc}</p>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
