import { Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + name */}
          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-xs">
                KA
              </div>
              <span className="text-white font-medium">Khaled Alarda</span>
            </button>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(`#${link.toLowerCase()}`)}
                className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/in/khalid-ardah/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:khalid.jamal.4002@gmail.com"
              className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
          <p className="text-xs text-zinc-600">
            &copy; {currentYear} Khaled Alarda. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
