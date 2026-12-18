import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Camera,
  Clapperboard,
  Gamepad2,
  GraduationCap,
  Instagram,
  Lightbulb,
  MapPin,
  Plane,
} from 'lucide-react';

type FactItem = { text: string; tag?: string };
type Fact = { icon: ReactNode; label: string; items: FactItem[] };

const facts: Fact[] = [
  {
    icon: <Briefcase className="w-5 h-5" />,
    label: 'Now',
    items: [{ text: 'Co-founder & Product and Business Operations Lead', tag: 'mymg.app' }, { text: 'Casual contract ECE\u00a0Teacher' }],
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    label: 'Education',
    items: [
      { text: 'BS ICT', tag: '2018' },
      { text: 'Graduate Diploma in Teaching\u00a0(ECE)', tag: '2024' },
    ],
  },
  {
    icon: <Award className="w-5 h-5" />,
    label: 'Recognition',
    items: [{ text: 'Best Capstone Project nominee' }, { text: 'Featured in NZTC graduate profiles', tag: '2025' }],
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: 'Based in',
    items: [{ text: 'Auckland, New\u00a0Zealand' }, { text: 'NZ permanent resident' }],
  },
];

type Interest = { name: string; icon: ReactNode; href?: string; linkLabel?: string };

const interests: Interest[] = [
  {
    name: 'Digital art',
    icon: <Instagram className="w-4 h-4" />,
    href: 'https://www.instagram.com/the_art_of_cj_remedio/',
    linkLabel: 'See my digital art on Instagram',
  },
  { name: 'Online gaming', icon: <Gamepad2 className="w-4 h-4" /> },
  { name: 'Travel', icon: <Plane className="w-4 h-4" /> },
  { name: 'Photography', icon: <Camera className="w-4 h-4" /> },
  { name: 'Videography & editing', icon: <Clapperboard className="w-4 h-4" /> },
  { name: 'Design inspiration', icon: <Lightbulb className="w-4 h-4" /> },
];

function FactLine({ item }: { item: FactItem }) {
  return (
    <span className="block font-semibold leading-snug text-balance text-gray-900 dark:text-white text-sm sm:text-base">
      {item.text}
      {item.tag && (
        <span className="ml-1.5 inline-block align-[0.1em] rounded-full bg-secondary-50 dark:bg-secondary-900/40 border border-secondary-200 dark:border-secondary-800 px-2 py-px text-[0.7rem] font-semibold leading-4 text-secondary-700 dark:text-secondary-300 whitespace-nowrap">
          {item.tag}
        </span>
      )}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[2fr_3fr] gap-10 md:gap-14 items-center md:items-start">
          <div className="flex justify-center md:sticky md:top-24 md:pt-2">
            <img
              src="/cj-remedio-profile.jpg"
              alt="Christine Joy Remedio"
              className="w-3/4 max-w-[18rem] sm:max-w-sm md:w-full aspect-square object-cover rounded-full shadow-xl animate-fade-in border-8 border-y-emerald-200 dark:border-secondary-700"
            />
          </div>
          <div className="animate-slide-up">
            <p className="text-sm font-semibold uppercase tracking-widest text-secondary-700 dark:text-secondary-400 mb-3 text-center md:text-left">
              About me
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight mb-6 text-gray-900 dark:text-white text-balance text-center md:text-left">
              I bridge the gap between the people who{' '}
              <span className="bg-gradient-to-r from-primary-600 to-secondary-500 dark:from-primary-400 dark:to-secondary-300 bg-clip-text text-transparent">
                use software
              </span>{' '}
              and the people who build it.
            </h2>
            <p className="mb-4 text-base md:text-lg text-gray-700 dark:text-gray-300">
              I'm Christine Joy (CJ), an ICT graduate and the Co-founder &amp; Product and Business Operations Lead of{' '}
              <a
                href="https://mymg.app"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-secondary-700 dark:text-secondary-400 underline underline-offset-4 hover:text-secondary-600"
              >
                mymg.app
              </a>
              , a New Zealand booking platform for appointment-based businesses. I lead our developers, designers and support team: I set priorities, shape the UI/UX, test the
              product with the team and approve releases, and onboard and support the customers who rely on it.
            </p>
            <p className="mb-4 text-base md:text-lg text-gray-700 dark:text-gray-300">
              My path is a little different. I started designing and building websites as a freelancer in 2014,
              completed my BS in ICT in 2018, then moved into early childhood education in New Zealand, where I
              qualified as a teacher. Teaching taught me patience, clear communication and how to explain technology
              to anyone. I now use those skills every day with customers and developers.
            </p>
            <p className="mb-6 text-base md:text-lg text-gray-700 dark:text-gray-300">
              Today I'm the link between everyone involved. I plan features with the business, bring in feedback from
              clients, brief and work side by side with developers, and test what gets built before I approve it for
              release. I also build hands-on by directing AI coding agents, mostly on the front end and for some backend
              features, so I understand the work from the inside and can keep everyone moving in the same direction.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
              {facts.map((f) => (
                <li
                  key={f.label}
                  className="flex items-start gap-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-3 sm:p-4"
                >
                  <span className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-900/40 text-secondary-700 dark:text-secondary-300 shrink-0">
                    {f.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{f.label}</span>
                    {f.items.length === 1 ? (
                      <FactLine item={f.items[0]} />
                    ) : (
                      <ul className="mt-1 space-y-2">
                        {f.items.map((item) => (
                          <li key={item.text} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500"
                            />
                            <FactLine item={item} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">Outside work</p>
              <ul className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                {interests.map((i) =>
                  i.href ? (
                    <li key={i.name}>
                      <a
                        href={i.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${i.linkLabel ?? i.name} (opens in a new tab)`}
                        title={i.linkLabel}
                        className="group inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-orange-400 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:brightness-110 transition"
                      >
                        {i.icon} {i.name}
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ) : (
                    <li
                      key={i.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-50 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-200 text-sm"
                    >
                      {i.icon} {i.name}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
