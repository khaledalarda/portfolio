const skillGroups = [
  {
    title: 'Frontend Frameworks',
    skills: ['React', 'Next.js', 'React Native', 'Vue.js', 'Nuxt 3', 'Angular'],
  },
  {
    title: 'AI & LLMs',
    skills: ['Claude API', 'AI Agents', 'Tool Use', 'WhatsApp Business Platform', 'n8n', 'Claude Code'],
  },
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Go', 'Java', 'PHP'],
  },
  {
    title: 'State & Architecture',
    skills: ['Redux', 'Redux Saga', 'NgRx', 'Design Systems'],
  },
  {
    title: 'UI & Styling',
    skills: ['Tailwind CSS', 'Shadcn UI', 'Material-UI', 'Ant Design', 'Bootstrap'],
  },
  {
    title: 'Backend & API',
    skills: ['Laravel', 'Go', 'Spring Boot', 'REST APIs', 'MySQL', 'WebSockets'],
  },
  {
    title: 'Testing & Quality',
    skills: ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'Cypress', 'MSW'],
  },
  {
    title: 'DevOps & Tools',
    skills: ['AWS', 'CI/CD', 'Sentry', 'Statsig', 'Firebase', 'Git'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-violet-400 glass rounded-full mb-4">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Skills &{' '}
            <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Expertise</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="glass glass-hover rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-sm font-semibold text-zinc-300 mb-4 uppercase tracking-wider">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium bg-violet-500/[0.06] text-zinc-300 border border-violet-500/10 rounded-lg hover:bg-violet-500/[0.12] hover:text-violet-300 hover:border-violet-500/20 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="mt-12 glass rounded-2xl p-8 text-center">
          <h3 className="text-lg font-semibold text-white mb-4">Languages</h3>
          <div className="flex justify-center gap-8 flex-wrap">
            <div>
              <span className="text-2xl font-bold text-white">Arabic</span>
              <p className="text-sm text-zinc-500 mt-1">Native</p>
            </div>
            <div className="w-px h-12 bg-white/[0.06]" />
            <div>
              <span className="text-2xl font-bold text-white">English</span>
              <p className="text-sm text-zinc-500 mt-1">Professional Working Proficiency</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
