import { ArrowUpRight, BadgeCheck, Briefcase, GraduationCap, Heart } from 'lucide-react';
import type { ReactNode } from 'react';

type Role = {
  role: string;
  company: string;
  companyUrl?: string;
  meta?: string;
  period: string;
  summary?: string;
  points: string[];
};

const itExperience: Role[] = [
  {
    role: 'Co-founder & Product and Business Operations Lead',
    company: 'Talamora Limited (mymg.app)',
    companyUrl: 'https://mymg.app',
    meta: 'Auckland · Start-up venture',
    period: 'Apr 2026 – Present',
    summary:
      'Co-founded a New Zealand SaaS platform for appointment-based businesses, combining product leadership, operational decision-making and hands-on technology work.',
    points: [
      'Lead a team of developers, designers and support/operations staff: set priorities and the roadmap, write briefs, run team check-ins, test and approve work for release, and train and mentor team members.',
      'Lead front-end development and build some backend features by directing AI; work side by side with developers, business owners and clients, and share overall product decisions with my co-founder, who does the final ship once I approve a release.',
      'Lead product planning and feature prioritisation, coordinating requirements, user flows and implementation with developers and business stakeholders.',
      'Lead UI/UX design direction and contribute to platform design and feature development, using AI-assisted tools for prototyping, implementation and troubleshooting.',
      'Test in layers: AI-driven automated testing, hands-on manual testing and testing with the team; document test results and defects, and collaborate with developers on improvements.',
      'Contribute to business strategy, pricing and growth initiatives; gather merchant feedback and identify opportunities to improve product adoption.',
      'Support customer acquisition, onboarding, software configuration, data migration and technical enquiries.',
      'Lead digital marketing, product demonstrations and user-facing communications to help customers discover and use the platform.',
    ],
  },
  {
    role: 'Product Contributor · UI/UX and Manual Testing',
    company: 'Trovellar travel journal web app',
    meta: 'Unpaid project, as needed',
    period: '2024 – Present',
    points: [
      'Contributed to UI layout, manual feature testing, navigation and form validation; provided usability feedback during iterative product refinement.',
    ],
  },
  {
    role: 'Freelance Web Designer',
    company: 'Floral Muzik NZ',
    meta: 'Auckland',
    period: 'Mar 2021 – Jun 2021',
    points: [
      'Redesigned website layouts using WordPress and Squarespace, improved responsiveness and content organisation, and handled client feedback.',
    ],
  },
  {
    role: 'Freelance Web Developer and Graphic Designer',
    company: 'Lavon Enterprises and Ventures',
    period: 'May 2014 – Dec 2016',
    points: [
      'Created HTML/CSS web content and digital graphics, communicated requirements with the client and resolved design and development issues.',
    ],
  },
];

const otherExperience: Role[] = [
  {
    role: 'Qualified ECE Teacher',
    company: 'Neemo Childcare Centre',
    meta: 'Hillcrest, Auckland',
    period: 'Apr 2023 – Present',
    summary:
      'Casual qualified teacher since Sep 2026; permanent part-time qualified teacher Dec 2024 – Sep 2026; worked in the centre while completing my teaching qualification from Apr 2023.',
    points: [
      'Plan, implement and evaluate learning programmes aligned with Te Whāriki, balancing intentional teaching with child-led exploration in a Reggio Emilia-influenced centre.',
      'Observe, assess and document children’s learning, and bring whānau aspirations into curriculum planning.',
      'Create safe, inclusive environments that support wellbeing, communication and belonging, and promote bicultural practice through te reo Māori and tikanga Māori.',
      'Build reciprocal relationships with tamariki, whānau and colleagues; contribute to collaborative planning, internal evaluation, health and safety, and mentoring.',
    ],
  },
  {
    role: 'Teacher Assistant & Administration Assistant',
    company: 'Real Kids Early Learning Centre',
    meta: 'Hobsonville, Auckland',
    period: 'Apr 2019 – Aug 2021',
    summary: 'A dual role: supporting teaching in a Reggio Emilia-inspired centre, and running administration and technology support.',
    points: [
      'Supported Reggio Emilia-inspired learning, child-led inquiry and creative exploration, along with daily care and positive relationships with children and families.',
      'Handled administration and digital records: internal data auditing, data entry and file backup.',
      'Provided IT support and onboarding help for staff, and ran a workshop training teachers to use technology devices.',
    ],
  },
  {
    role: 'Online English Teacher',
    company: 'BIBO Global Opportunity',
    meta: 'Cebu, Philippines',
    period: 'Feb 2018 – Jan 2019',
    points: [
      'Delivered online English lessons to learners of different ages, supporting their communication, confidence and participation.',
    ],
  },
];

type Credential = {
  qualification: string;
  school: string;
  period: string;
  note?: string;
  link?: { href: string; label: string };
};

const education: Credential[] = [
  {
    qualification: 'Graduate Diploma in Teaching (Early Childhood Education)',
    school: 'New Zealand Tertiary College',
    period: 'Completed Dec 2024',
    note: 'Featured in NZTC’s graduate profiles (Mar 2025).',
    link: {
      href: 'https://www.nztertiarycollege.ac.nz/news-events/allnews/new-country-and-new-career-graduate-diploma-teaching-ece-graduate',
      label: 'Read the NZTC article',
    },
  },
  {
    qualification: 'Bachelor of Science in Information and Communications Technology',
    school: 'University of San Carlos, Cebu, Philippines',
    period: 'Completed Mar 2018',
    note: 'Relevant coursework: Quality Assurance, Database Systems, Web Application Development, Human Computer Interaction, Networking and UX Design.',
  },
];

const certifications: Credential[] = [
  {
    qualification: 'Teaching Council of Aotearoa New Zealand registration',
    school: 'Tōmua: Provisional Practising Certificate · Registration no. 446508',
    period: 'Valid until Dec 2027',
    note: 'Working towards full certification.',
  },
  {
    qualification: 'Workplace First Aid',
    school: 'Practical Training Solutions · NZQA units 6400, 6401, 6402',
    period: 'Valid until Apr 2028',
    note: 'Revalidated Apr 2026.',
  },
];

function CredentialList({ items }: { items: Credential[] }) {
  return (
    <div className="grid gap-4 md:gap-6">
      {items.map((e) => (
        <div key={e.qualification} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
            <h4 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">{e.qualification}</h4>
            <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">{e.period}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 font-medium">{e.school}</p>
          {e.note && <p className="mt-2 text-gray-700 dark:text-gray-300">{e.note}</p>}
          {e.link && (
            <a
              href={e.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block py-2.5 font-semibold text-secondary-700 dark:text-secondary-400 hover:text-secondary-600 underline underline-offset-4"
            >
              {e.link.label}
              <ArrowUpRight className="ml-1 inline-block w-4 h-4 align-[-0.15em]" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

function GroupHeading({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">
      <span className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-900/30 text-secondary-700 dark:text-secondary-300">{icon}</span>
      {children}
    </h3>
  );
}

function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative border-l-2 border-secondary-200 dark:border-secondary-800 ml-2 space-y-8 md:space-y-10">
      {roles.map((r) => (
        <li key={`${r.role}-${r.company}`} className="pl-6 sm:pl-8 relative">
          <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-secondary-500 ring-4 ring-gray-50 dark:ring-gray-800" />
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
            <h4 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">{r.role}</h4>
            <time className="shrink-0 text-sm text-gray-500 dark:text-gray-400">{r.period}</time>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            {r.companyUrl ? (
              <a
                href={r.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-secondary-700 dark:text-secondary-400 underline-offset-4 hover:underline"
              >
                {r.company}
              </a>
            ) : (
              <span className="font-medium">{r.company}</span>
            )}
            {r.meta && <span className="text-gray-500 dark:text-gray-400"> · {r.meta}</span>}
          </p>
          {r.summary && <p className="mt-2 text-gray-700 dark:text-gray-300">{r.summary}</p>}
          {r.points.length > 0 && (
            <ul className="mt-3 space-y-1.5 list-disc pl-5 marker:text-secondary-500 text-gray-700 dark:text-gray-300">
              {r.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Experience
        </h2>

        <GroupHeading icon={<Briefcase className="w-5 h-5" />}>IT Experience</GroupHeading>
        <Timeline roles={itExperience} />

        <div className="mt-14">
          <GroupHeading icon={<Heart className="w-5 h-5" />}>Other Work Experience</GroupHeading>
          <Timeline roles={otherExperience} />
        </div>

        <div id="education" className="mt-14">
          <GroupHeading icon={<GraduationCap className="w-5 h-5" />}>Education</GroupHeading>
          <CredentialList items={education} />
        </div>

        <div id="certifications" className="mt-14">
          <GroupHeading icon={<BadgeCheck className="w-5 h-5" />}>Registration &amp; Certifications</GroupHeading>
          <CredentialList items={certifications} />
        </div>
      </div>
    </section>
  );
}
