import { Smartphone, Mail, Globe, MapPin } from 'lucide-react';
import logo from '../assets/LegaHubIcon.png';

const contacts = [
  {
    icon: Smartphone,
    label: 'Mobile Hotline',
    value: '+966 50 360 2359',
    href: 'tel:+966503602359',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@legacyglobalsa.com',
    href: 'mailto:info@legacyglobalsa.com',
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'www.legacyglobalsa.com',
    href: 'https://www.legacyglobalsa.com',
    external: true,
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Near Al Mutlaq Hotel\nKing Abdulaziz Rd\nKSA',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-azure-900/20 blur-[150px] pointer-events-none rounded-t-full z-[-1]" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-6xl font-medium tracking-tight text-white font-display mb-6">
          Let's Build a <br />
          <span className="font-serif italic font-light text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">
            Smarter Supply Chain
          </span>
        </h2>
        <p className="text-lg text-neutral-400 mb-12 max-w-2xl mx-auto">
          Partner with LEGAHUB to transform your supply chain into a highly efficient,
          technology-enabled operation that saves time, reduces costs, and drives growth.
        </p>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20 text-left">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center text-neutral-400 mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="block text-xs text-neutral-500 font-medium uppercase tracking-wider mb-1">
                  {c.label}
                </span>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="text-sm font-medium text-white hover:text-azure-400 transition-colors"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="text-sm font-medium text-white leading-tight block whitespace-pre-line">
                    {c.value}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
          <div className="flex items-center gap-2">
            <img src={logo} alt="LegaHub" className="w-4 h-4" />
            <span>© {new Date().getFullYear()} LEGAHUB. All rights reserved.</span>
          </div>
          <span>A Division of Legacy Global Commercial Services Co.</span>
        </div>
      </div>
    </section>
  );
}
