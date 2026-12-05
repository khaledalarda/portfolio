import { Code2, Rocket, Users, GraduationCap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    label: 'Years of Experience',
    value: '~10',
    color: 'violet',
  },
  {
    icon: Rocket,
    label: 'Projects Delivered',
    value: '15+',
    color: 'fuchsia',
  },
  {
    icon: Users,
    label: 'Companies',
    value: '6+',
    color: 'indigo',
  },
  {
    icon: GraduationCap,
    label: 'BSc Computer Eng.',
    value: '2017',
    color: 'purple',
  },
];

const colorMap: Record<string, string> = {
  violet: 'from-violet-500 to-violet-600 text-violet-400 bg-violet-500/10',
  fuchsia: 'from-fuchsia-500 to-fuchsia-600 text-fuchsia-400 bg-fuchsia-500/10',
  indigo: 'from-indigo-500 to-indigo-600 text-indigo-400 bg-indigo-500/10',
  purple: 'from-purple-500 to-purple-600 text-purple-400 bg-purple-500/10',
};

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-violet-400 glass rounded-full mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Building products that{' '}
            <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">matter</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-3 space-y-5">
            <p className="text-lg text-zinc-300 leading-relaxed">
              I'm a product-minded front-end engineer from Palestine with nearly 10 years building customer-facing web and
              mobile products, from Angular big-data platforms to leading teams and co-founding an e-commerce marketplace.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              Most recently at <span className="text-zinc-200 font-medium">Upwork</span>, I built AI agents that infer
              freelancer skills and categories, and core pages for Upwork Outcomes. Before that I led a team at
              <span className="text-zinc-200 font-medium"> Ninja Van</span> using React/Next.js and Go, and built critical
              supply-chain systems at <span className="text-zinc-200 font-medium">Apple</span>.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              As co-founder and CTO of <span className="text-violet-400 font-medium">Tal3a</span>, I built the web marketplace
              and the store operations console end to end, and the AI layer on top: import and finance assistants built on Claude, and a Claude-powered WhatsApp assistant all
              45 shops use to create products, update stock and check their finances by chat. I lead a team of 3 engineers
              alongside marketing and operations.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              I hold a BSc in Computer Engineering from Al-Najah University, Palestine (2013&ndash;2017), and I'm passionate about
              clean architecture, developer experience, and building products that serve real communities.
            </p>
          </div>

          {/* Stats cards */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map((item) => {
              const colors = colorMap[item.color];
              const iconBg = colors.split(' ').slice(2).join(' ');
              return (
                <div
                  key={item.label}
                  className="glass glass-hover rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center mx-auto mb-3`}>
                    <item.icon className={`w-5 h-5 ${colors.split(' ')[2]}`} />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{item.value}</div>
                  <div className="text-xs text-zinc-500">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
