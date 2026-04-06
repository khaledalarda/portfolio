import { Building2, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  companyUrl?: string;
  via?: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Upwork',
    companyUrl: 'https://www.upwork.com',
    location: 'Ramallah, Palestine',
    period: 'Sep 2024 — Present',
    current: true,
    highlights: [
      'Building core pages for Upwork Outcomes, a results-driven service offering, using Nuxt 3 and Vue.js with a proprietary design system.',
      'Collaborating with a global cross-functional team (FE, BE, QA) within the Marketplace Engineering department.',
      'Maintaining strong test coverage with unit tests (Vitest) and end-to-end tests (Cypress).',
      'Contributing to internal CI/CD configuration and tooling, improving automation workflows across teams.',
    ],
    tags: ['Nuxt 3', 'Vue.js', 'Vitest', 'Cypress', 'CI/CD'],
  },
  {
    title: 'Co-Founder & Lead Frontend Engineer',
    company: 'Tal3a',
    location: 'Palestine',
    period: '2024 — Present',
    current: true,
    highlights: [
      'Co-founded Tal3a (طالعة), a multi-vendor e-commerce marketplace connecting local Palestinian shops with customers.',
      'Architected and built the entire admin panel from scratch using Next.js 15, React 19, TypeScript, Tailwind, and Shadcn UI.',
      'Engineered role-based parallel routing serving 5 distinct user types: admin, vendor, manager, data entry, and marketing.',
      'Implemented full bilingual (Arabic/English) support with RTL layout, i18n, and locale-aware routing.',
      'Contributed to backend features using Laravel for admin and customer APIs.',
    ],
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'Laravel', 'RTL/i18n'],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Ninja Van',
    companyUrl: 'https://www.ninjavan.co',
    location: 'Ramallah, Palestine',
    period: 'Mar 2022 — Jul 2024',
    highlights: [
      'Led 5+ internal projects as PIC, from gathering requirements to implementation and delivery, using React/Next.js and Go.',
      'Facilitated agile processes, sprint planning, and retrospectives while streamlining project workflows.',
      'Actively developed the "Akira" design system, enhancing shared components for better integration across projects.',
      'Provided mentorship and guidance to foster professional growth within the team.',
    ],
    tags: ['React', 'Next.js', 'Go', 'Design Systems', 'Agile'],
  },
  {
    title: 'Frontend Engineer',
    company: 'Apple Inc.',
    companyUrl: 'https://www.apple.com',
    via: 'ASAL Technologies',
    location: 'Ramallah / Herzliya',
    period: 'Apr 2021 — Mar 2022',
    highlights: [
      'Spearheaded frontend development of an internal system managing inventories and labs, integral to Apple\'s critical supply chain.',
      'Analyzed and translated business requirements from internal users in Apple laboratories.',
      'Implemented UIs using Angular and Spring Boot frameworks.',
    ],
    tags: ['Angular', 'Spring Boot', 'TypeScript'],
  },
  {
    title: 'Frontend Engineer',
    company: 'Restaurant365',
    companyUrl: 'https://www.restaurant365.com',
    via: 'Foothill Technology Solutions',
    location: 'Nablus, Palestine',
    period: 'Nov 2018 — Apr 2021',
    highlights: [
      'Built React components for real-time data transfer using WebSockets with cross-tab synchronization.',
      'Developed reusable component library used by other developers across the system.',
      'Migrated the entire platform from legacy codebase to React.',
    ],
    tags: ['React', 'WebSockets', 'Migration'],
  },
  {
    title: 'Frontend Engineer',
    company: 'Frontline PCB',
    companyUrl: 'https://www.frontline.com',
    via: 'EXALT Technologies',
    location: 'Ramallah, Palestine',
    period: 'Jan 2017 — Nov 2018',
    highlights: [
      'Created the codebase and developed main features for an Angular big-data frontend project.',
      'Embedded third-party BI and data analysis components.',
      'Led the upgrade from AngularJS to Angular 2 then 4.',
    ],
    tags: ['Angular', 'AngularJS', 'Big Data', 'BI'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      {/* Subtle gradient divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-violet-400 glass rounded-full mb-4">
            Career Path
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Professional{' '}
            <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Experience</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/40 via-fuchsia-500/20 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative group md:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-[16px] top-7 w-[15px] h-[15px] rounded-full border-2 border-violet-500 bg-surface hidden md:flex items-center justify-center z-10 group-hover:border-fuchsia-400 transition-colors">
                  {exp.current && (
                    <div className="w-[7px] h-[7px] rounded-full bg-violet-500 group-hover:bg-fuchsia-400 transition-colors" />
                  )}
                </div>

                <div className="glass glass-hover rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-violet-400" />
                          {exp.companyUrl ? (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-violet-400 hover:text-violet-300 font-medium text-sm transition-colors"
                            >
                              {exp.company}
                            </a>
                          ) : (
                            <span className="text-violet-400 font-medium text-sm">{exp.company}</span>
                          )}
                          {exp.via && (
                            <span className="text-zinc-500 text-sm">via {exp.via}</span>
                          )}
                        </div>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-500 text-sm">{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="px-2.5 py-0.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                          Current
                        </span>
                      )}
                      <span className="text-sm text-zinc-500 font-mono">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-zinc-400 text-sm leading-relaxed">
                        <ChevronRight className="w-3.5 h-3.5 text-violet-500/60 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-violet-500/[0.07] text-violet-300 border border-violet-500/10 rounded-lg"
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
      </div>
    </section>
  );
}
