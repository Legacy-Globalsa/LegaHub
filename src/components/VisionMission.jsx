import { Eye, Target } from 'lucide-react';

const missions = [
  'Deliver smart, reliable, and AI-powered supply chain solutions for businesses of all sizes.',
  'Provide real-time inventory tracking, predictive analytics, and automated logistics to optimize operational efficiency.',
  'Integrate advanced technology, automation, and innovative processes to reduce errors, save costs, and increase speed.',
  'Build long-term partnerships with clients, suppliers, and technology innovators to create a seamless ecosystem.',
];

export default function VisionMission() {
  return (
    <section id="vision" className="py-24 relative border-t border-white/5 bg-neutral-900/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top: Full-width image banner with spinning border */}
        <div className="glow-border mb-16 h-64 sm:h-80">
          <div className="glow-spinner" />
          <div className="glow-content relative h-full">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=500&fit=crop&q=80"
              alt="Global supply chain"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
            <div className="relative z-10 flex items-center h-full px-8 sm:px-12">
              <div className="max-w-lg">
                <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white font-display mb-3 leading-tight">
                  Connecting businesses <br />
                  <span className="text-azure-400">across the Kingdom</span>
                </h2>
                <p className="text-sm text-neutral-300">
                  Bridging every link in the supply chain with intelligence and precision.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Vision */}
          <div className="relative">
            <div className="absolute -left-6 top-0 bottom-0 w-px bg-gradient-to-b from-azure-500/50 via-transparent to-transparent" />
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-azure-400 mb-6">
              <Eye className="w-4 h-4" strokeWidth={1.5} /> Our Vision
            </span>
            <h2 className="text-3xl font-medium tracking-tight text-white font-display mb-6 leading-tight">
              "To be the leading intelligent supply chain and inventory partner in the region,
              empowering businesses with innovative and technology-driven solutions."
            </h2>
          </div>

          {/* Mission */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-accent-400 mb-6">
              <Target className="w-4 h-4" strokeWidth={1.5} /> Our Mission
            </span>
            <ul className="space-y-6">
              {missions.map((text, i) => (
                <li key={i} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                    </div>
                  </div>
                  <p className="text-base text-neutral-400 leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
