import { Building2, ChevronRight } from 'lucide-react';
import type { ExperienceItem } from './types';

const experiences: ExperienceItem[] = [
  {
    title: 'Co-Founder & CTO',
    company: 'Tal3a',
    companyUrl: 'https://tal3a.ps/',
    location: 'Ramallah, Palestine',
    period: 'Jan 2026 — Present',
    current: true,
    highlights: [
      'Co-founded Tal3a (طالعة), a local-shops e-commerce marketplace: 45 shops and 5,000+ app users across Ramallah, Jenin and Tulkarm.',
      'Built the customer web marketplace end to end (Next.js 15, React 19, TypeScript): search, categories, shop pages, deals and coupons, multi-shop cart, checkout and order tracking, Arabic-first RTL.',
      'Built the store operations console that lets shop owners and the Tal3a team run the store without engineers: catalog, inventory, promotions, coupons, push campaigns, loyalty, reviews and finance across 7 role-based experiences.',
      'Built an in-house AI agent runtime on the Claude API (tool registry, streamed threads, per-turn budgets, monthly usage quotas, read-only execution) powering Tal3a\'s AI assistants.',
      'Built AI product drafts: shop owners send photos and a short note from the shop app, and the AI groups photos into products, drafts names, sizes, options and suggested prices, and asks for a retake when a photo is unusable.',
      'Built import and finance assistants as streamed agent chats in the admin console, where staff approve or reject each agent action; the import agent uses 20+ tools to turn a shop\'s website, spreadsheets or documents into products.',
      'Built a WhatsApp shop assistant: an LLM agent on Meta\'s WhatsApp Business Platform (n8n) that lets shop owners create products, update stock and open support tickets by chat, used by all 45 shops.',
      'Quality: 900+ front-end test files (including 90+ Playwright E2E suites) and 95%+ back-end test coverage, kept up by a daily AI coverage routine; agent guardrails and human review across every repository.',
    ],
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Claude API', 'AI Agents', 'WhatsApp Business', 'Laravel', 'AWS'],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Upwork',
    companyUrl: 'https://www.upwork.com',
    location: 'Ramallah, Palestine',
    period: 'Aug 2024 — Dec 2026',
    highlights: [
      'Built an AI skills inference feature where agents read freelancer profiles and infer the skills and categories that fit each freelancer.',
      'Extended the same agent-based inference to the job-post flow, suggesting categories and skills to clients while they write a job.',
      'Built core customer-facing pages for Upwork Outcomes with Nuxt 3, Vue.js and Upwork\'s Figma-based design system; earlier built its standalone React predecessor (Outra).',
      'Maintained strong test coverage with unit (Vitest) and end-to-end (Cypress) tests, and contributed to shared CI/CD tooling.',
    ],
    tags: ['AI Agents', 'Nuxt 3', 'Vue.js', 'React', 'Vitest', 'Cypress'],
  },
  {
    title: 'Technical Team Lead',
    company: 'Ninja Van',
    companyUrl: 'https://www.ninjavan.co',
    location: 'Ramallah, Palestine',
    period: 'Mar 2022 — Jul 2024',
    highlights: [
      'Led a team of 4 (senior back-end, two senior full-stack and QA engineers) delivering 5+ internal products from requirements to release with React/Next.js and Go.',
      'Owned architecture decisions and code review across front end and back end; ran sprint planning and retrospectives.',
      'Contributed shared components to the "Akira" design system used across projects; mentored engineers and coached QA on test design.',
    ],
    tags: ['React', 'Next.js', 'Go', 'Design Systems', 'Team Lead'],
  },
  {
    title: 'Full Stack Engineer',
    company: 'Apple Inc.',
    companyUrl: 'https://www.apple.com',
    via: 'ASAL Technologies',
    location: 'Ramallah / Herzliya',
    period: 'Apr 2021 — Mar 2022',
    highlights: [
      'Led development of an internal inventory and lab management system that became part of Apple\'s critical supply-chain process.',
      'Built the Angular UIs and the Spring Boot REST APIs, database layer and unit tests behind them.',
      'Gathered and estimated requirements directly with users in Apple laboratories.',
    ],
    tags: ['Angular', 'Spring Boot', 'Java', 'TypeScript'],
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
