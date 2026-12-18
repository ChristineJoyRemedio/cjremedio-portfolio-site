import {
  BadgeCheck,
  Bug,
  ClipboardCheck,
  ExternalLink,
  GraduationCap,
  Headset,
  LayoutDashboard,
  Map,
  Palette,
  TrendingUp,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { ScrollDownButton } from '../components/ScrollDownButton';

const pillars = [
  {
    icon: <LayoutDashboard className="w-6 h-6" />,
    title: 'Product',
    points: [
      'Lead product planning and feature prioritisation',
      'Coordinate requirements, user flows and implementation with developers and stakeholders',
    ],
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: 'UI/UX',
    points: [
      'Lead UI/UX design direction for the platform',
      'Contribute to design and feature development, directing AI tools to prototype, build and troubleshoot',
    ],
  },
  {
    icon: <Bug className="w-6 h-6" />,
    title: 'Testing & QA',
    points: [
      'Combine AI-driven automated testing, hands-on manual testing and testing with the team',
      'Document test results and defects, and work with developers on fixes and improvements',
    ],
  },
  {
    icon: <Headset className="w-6 h-6" />,
    title: 'Customers & Support',
    points: [
      'Onboard customers, configure software and support data migration',
      'Handle technical enquiries and turn merchant feedback into improvements',
    ],
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Business & Growth',
    points: [
      'Contribute to business strategy, pricing and growth initiatives',
      'Lead digital marketing, product demos and user-facing communication',
    ],
  },
];

const team = ['Developers', 'Designers', 'Support & operations'];

const leadership = [
  {
    icon: <Map className="w-5 h-5" />,
    title: 'Priorities & roadmap',
    desc: 'Decide what we build next and in what order, and set the direction the team works towards.',
  },
  {
    icon: <ClipboardCheck className="w-5 h-5" />,
    title: 'Briefs & sign-off',
    desc: 'Write the requirements and briefs, test the work hands-on and with the team, then approve it for release. My co-founder does the final ship.',
  },
  {
    icon: <Workflow className="w-5 h-5" />,
    title: 'Meetings & coordination',
    desc: 'Run team check-ins, assign tasks and keep everyone aligned on deadlines.',
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: 'Training & mentoring',
    desc: 'Onboard and guide team members on the product, tools and processes.',
  },
];

const transferableRoles = [
  'Team Lead / Project Coordinator',
  'Software Tester / QA',
  'Product Owner / Analyst',
  'UI/UX Designer',
  'Implementation & Onboarding',
  'Technical Support',
  'Business Analyst',
];

export function CurrentRole() {
  return (
    <section id="current-role" className="py-16 md:py-24 px-4 sm:px-6 bg-white dark:bg-gray-900 flex flex-col items-center">
      <div className="w-full max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-secondary-100 dark:border-gray-800 bg-gradient-to-br from-secondary-50 via-white to-primary-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 shadow-xl p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-secondary-200/40 dark:bg-secondary-500/10 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-start">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-600 text-white text-xs sm:text-sm font-semibold mb-5">
                <span className="relative flex w-2 h-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full w-2 h-2 bg-white" />
                </span>
                Current role · Apr 2026 – Present
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900 dark:text-white text-balance mb-4">
                Co-founder &amp; Product and Business Operations Lead
              </h2>
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-2">
                <a
                  href="https://mymg.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-secondary-700 dark:text-secondary-400 underline-offset-4 hover:underline"
                >
                  mymg.app <ExternalLink size={18} />
                </a>{' '}
                <span className="text-gray-500 dark:text-gray-400">· Talamora Limited, Auckland</span>
              </p>
              <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-6 max-w-2xl">
                I co-founded a New Zealand SaaS booking platform for appointment-based businesses. Day to day, I connect
                the product, the people building it and the customers using it, combining product leadership,
                operational decision-making and hands-on technology work.
              </p>

              <div className="rounded-2xl bg-white/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary-700 dark:text-secondary-400 mb-3">
                  <BadgeCheck size={18} /> Experience that carries into
                </p>
                <ul className="flex flex-wrap gap-2">
                  {transferableRoles.map((role) => (
                    <li
                      key={role}
                      className="px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 text-sm font-medium"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live product preview */}
              <a
                href="https://mymg.app"
                target="_blank"
                rel="noreferrer"
                className="group mt-6 block rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-md hover:shadow-xl transition-shadow"
                aria-label="Visit mymg.app (opens in a new tab)"
              >
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-300" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
                  <span className="ml-3 flex-1 truncate rounded-md bg-white dark:bg-gray-900 px-3 py-0.5 text-xs text-gray-500 dark:text-gray-400">
                    mymg.app
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/mymg-app.jpg"
                    alt="The mymg.app website, showing the business dashboard"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </a>
              <a
                href="https://mymg.app"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white font-semibold shadow-lg shadow-primary-600/20 transition-colors"
              >
                <ExternalLink size={18} /> Visit mymg.app
              </a>
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <li
                  key={p.title}
                  className={`rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-sm p-5 ${
                    i === pillars.length - 1 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-900/40 text-secondary-700 dark:text-secondary-300">{p.icon}</span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{p.title}</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm sm:text-base text-gray-700 dark:text-gray-300 list-disc pl-5 marker:text-secondary-500">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          {/* Team leadership */}
          <div className="relative mt-8 lg:mt-12 rounded-2xl bg-gradient-to-br from-primary-700 via-primary-800 to-secondary-900 text-white p-6 sm:p-8 lg:p-10 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 lg:mb-8">
              <div className="max-w-3xl">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary-200 mb-3">
                  <UsersRound size={18} /> How I lead the team
                </p>
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-balance">
                  I lead the people building and running mymg.app. On development, I lead the front end and build
                  some backend features by directing AI. I work side by side with developers, business owners and
                  clients, and share the overall decisions with my co-founder.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 lg:justify-end shrink-0" aria-label="Team members I lead">
                {team.map((t) => (
                  <li key={t} className="px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {leadership.map((l) => (
                <li key={l.title} className="rounded-xl bg-white/10 border border-white/15 p-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="p-2 rounded-lg bg-secondary-400/20 text-secondary-200">{l.icon}</span>
                    <h3 className="font-bold">{l.title}</h3>
                  </div>
                  <p className="text-primary-100 text-sm sm:text-base">{l.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ScrollDownButton href="#about" className="mt-10" />
    </section>
  );
}
