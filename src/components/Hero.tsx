import { ArrowDown, Linkedin, Mail, MapPin } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/[0.07] rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-fuchsia-600/[0.05] rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/[0.04] rounded-full blur-[140px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Profile image */}
        <div className="mb-8 animate-fade-in">
          <div className="w-36 h-36 sm:w-40 sm:h-40 mx-auto rounded-full p-[3px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-violet-500">
            <img
              src="./profile.jpeg"
              alt="Khaled Alarda"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 animate-fade-in animation-delay-100">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-zinc-400">Available for opportunities</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-slide-up animation-delay-100">
          <span className="text-white">Khaled</span>
          <br />
          <span className="text-gradient bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 animate-gradient">
            Alarda
          </span>
        </h1>

        {/* Title */}
        <p className="text-lg sm:text-xl md:text-2xl text-zinc-400 mb-3 animate-slide-up animation-delay-200">
          Senior Software Engineer & Co-Founder
        </p>

        {/* Location */}
        <div className="flex items-center justify-center gap-1.5 text-zinc-500 mb-10 animate-slide-up animation-delay-300">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Ramallah, Palestine</span>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animation-delay-300">
          9+ years crafting scalable web applications, leading frontend teams, and co-founding{' '}
          <a href="https://tal3a.ps/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
            Tal3a
          </a>
          {' '}&mdash; Palestine's emerging multi-vendor marketplace.
          Currently building Upwork Outcomes at{' '}
          <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
            Upwork
          </a>.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up animation-delay-400">
          <button
            onClick={() => scrollTo('#contact')}
            className="px-8 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Get in Touch
          </button>
          <button
            onClick={() => scrollTo('#projects')}
            className="px-8 py-3.5 glass glass-hover text-zinc-300 hover:text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5"
          >
            View Work
          </button>
        </div>

        {/* Social links */}
        <div className="flex gap-3 justify-center animate-slide-up animation-delay-500">
          <a
            href="https://linkedin.com/in/khalid-ardah/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass glass-hover rounded-xl transition-all duration-300 group"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-zinc-500 group-hover:text-violet-400 transition-colors" />
          </a>
          <a
            href="mailto:khalid.jamal.4002@gmail.com"
            className="p-3 glass glass-hover rounded-xl transition-all duration-300 group"
            aria-label="Email"
          >
            <Mail className="w-5 h-5 text-zinc-500 group-hover:text-violet-400 transition-colors" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 hover:text-zinc-400 transition-colors animate-fade-in animation-delay-700"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
}
