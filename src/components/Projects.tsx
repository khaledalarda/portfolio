import { ExternalLink, Smartphone, Stethoscope, Monitor, Store, Bot } from 'lucide-react';
import type { Project, ProjectFact } from './types';

const tal3aFacts: ProjectFact[] = [
  { label: 'Shops', value: '45 local shops' },
  { label: 'App users', value: '5,000+' },
  { label: 'Cities', value: 'Ramallah, Jenin, Tulkarm' },
  { label: 'Web', value: 'Next.js 15 + React 19' },
  { label: 'AI', value: 'Claude agents + WhatsApp assistant' },
  { label: 'Team', value: '3 engineers + marketing & ops' },
];

const projects: Project[] = [
  {
    id: 'tal3a',
    title: 'Tal3a (طالعة)',
    subtitle: 'Co-Founder & CTO',
    description:
      "A local-shops e-commerce marketplace connecting neighborhood shops with customers. I built the customer web marketplace and the store operations console end to end, front end and back end, plus the AI layer: import and finance assistants in the admin console, and a WhatsApp assistant that shop owners use to create products, update stock and check their finances by chat. The console lets shop owners and the Tal3a team run catalog, inventory, promotions, coupons, push campaigns, loyalty, reviews and finance without engineers.",
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'Claude API', 'AI Agents', 'WhatsApp Business', 'Laravel', 'AWS', 'Playwright', 'RTL/i18n'],
    icon: Store,
    iconColor: 'from-violet-500 to-fuchsia-500',
    link: 'https://tal3a.ps/',
    featured: true,
  },
  {
    title: 'Tal3a AI Agents',
    subtitle: 'Claude agents for shop owners and staff — WhatsApp assistant used by all 45 shops',
    description:
      'An in-house agent runtime on the Claude API with a tool registry, streamed conversation threads, per-turn budgets, usage quotas and read-only execution for sensitive data. On top of it: a WhatsApp assistant where shop owners create products, update stock and ask about their finances, a catalog import agent with 20+ tools that turns a shop\'s website or spreadsheets into products, and a finance agent for balances, settlements and invoices, with staff approving every change an agent wants to make.',
    tags: ['Claude API', 'Tool Use', 'Agents', 'WhatsApp Business', 'Laravel'],
    icon: Bot,
    iconColor: 'from-fuchsia-500 to-pink-500',
  },
  {
    title: 'Upwork — AI Skills Inference & Outcomes',
    subtitle: 'Senior Software Engineer at Upwork',
    description:
      'Built an AI feature where agents read freelancer profiles and infer the skills and categories that fit each freelancer, then extended it to suggest skills and categories to clients writing a job post. Also built core pages for Upwork Outcomes with Nuxt 3 and Vue.js, with Vitest and Cypress coverage.',
    tags: ['AI Agents', 'Nuxt 3', 'Vue.js', 'Vitest', 'Cypress'],
    icon: Monitor,
    iconColor: 'from-emerald-500 to-teal-500',
    link: 'https://www.upwork.com/',
  },
  {
    title: 'Extra Cash App',
    subtitle: 'Personal Project — 5,000+ Active Users',
    description:
      'A cash-back mobile application deployed on both Google Play Store and Apple App Store. Managed the entire lifecycle from concept and development to deployment and ongoing updates.',
    tags: ['React Native', 'iOS', 'Android', 'App Store'],
    icon: Smartphone,
    iconColor: 'from-amber-500 to-orange-500',
  },
  {
    title: 'IOHealth',
    subtitle: 'Freelance — UAE-Based Healthcare Startup',
    description:
      'Healthcare platform streamlining doctor-patient interactions through appointments, chat, and video calls. Worked on key features, enhancing functionality and user experience while collaborating with an international team.',
    tags: ['React Native', 'Healthcare', 'WebRTC', 'Chat'],
    icon: Stethoscope,
    iconColor: 'from-sky-500 to-blue-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-violet-400 glass rounded-full mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Featured{' '}
            <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Projects</span>
          </h2>
        </div>

        {/* Featured project — Tal3a */}
        {projects
          .filter((p) => p.featured)
          .map((project) => (
            <div
              key={project.title}
              id={project.id}
              className="relative mb-12 group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-violet-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative glass rounded-2xl border-violet-500/10 p-8 sm:p-10 transition-all duration-300 hover:border-violet-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.iconColor} flex items-center justify-center flex-shrink-0`}>
                    <project.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-violet-400">Featured Project</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-4 mb-1">{project.title}</h3>
                <p className="text-violet-400 font-medium text-sm mb-5">{project.subtitle}</p>
                <p className="text-zinc-400 leading-relaxed mb-6 max-w-3xl">{project.description}</p>

                {/* Tal3a feature highlights */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {tal3aFacts.map((item) => (
                    <div key={item.label} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                      <span className="text-zinc-500">{item.label}:</span>
                      <span className="text-zinc-300">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-violet-500/[0.07] text-violet-300 border border-violet-500/10 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Visit Tal3a
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.title}
                className="glass glass-hover rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.iconColor} flex items-center justify-center flex-shrink-0`}>
                    <project.icon className="w-5 h-5 text-white" />
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
                      aria-label="Visit website"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-violet-400/80 mb-3">{project.subtitle}</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-medium bg-white/[0.03] text-zinc-400 border border-white/[0.06] rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
