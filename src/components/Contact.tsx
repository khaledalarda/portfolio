import { Mail, MapPin, Phone, Linkedin, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'khalid.jamal.4002@gmail.com',
    href: 'mailto:khalid.jamal.4002@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+972 56-904-8848',
    href: 'tel:+972569048848',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Ramallah, Palestine · Open to relocation',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/khalid-ardah',
    href: 'https://linkedin.com/in/khalid-ardah/',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-violet-400 glass rounded-full mb-4">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Let's{' '}
            <span className="text-gradient bg-gradient-to-r from-violet-400 to-fuchsia-400">Connect</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Have a project in mind, a question, or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((item) => {
            const content = (
              <div className="glass glass-hover rounded-2xl p-6 flex items-center gap-5 transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/20 transition-colors">
                  <item.icon className="w-5 h-5 text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-zinc-200 font-medium truncate group-hover:text-violet-300 transition-colors">
                    {item.value}
                  </p>
                </div>
              </div>
            );

            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {content}
                </a>
              );
            }

            return <div key={item.label}>{content}</div>;
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="mailto:khalid.jamal.4002@gmail.com"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Send className="w-4 h-4" />
            Send me an Email
          </a>
        </div>
      </div>
    </section>
  );
}
