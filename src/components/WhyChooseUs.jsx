import { CheckCircle2, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    icon: CheckCircle2,
    title: 'AI-driven architecture',
    desc: 'Supply chain and inventory management powered by predictive models.',
    highlight: false,
  },
  {
    icon: CheckCircle2,
    title: 'Real-time visibility',
    desc: 'Absolute control over stock and logistics with zero-latency updates.',
    highlight: false,
  },
  {
    icon: CheckCircle2,
    title: 'Technology-first approach',
    desc: 'Smart automation solutions that reduce operational costs and increase efficiency.',
    highlight: false,
  },
  {
    icon: ShieldCheck,
    title: 'Trusted expertise',
    desc: 'Operating under the proven umbrella of Legacy Global Commercial Services Co.',
    highlight: true,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 border-t border-white/5 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Content */}
          <div className="flex-1 text-left">
            <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white font-display mb-6">
              Why Choose <br />
              <span className="text-azure-400">LEGAHUB?</span>
            </h2>
            <p className="text-lg text-neutral-400 mb-10">
              We don't just provide software; we provide a fundamental upgrade to how your business
              handles its physical assets and logistics.
            </p>

            <div className="space-y-4">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${
                      r.highlight
                        ? 'border border-azure-500/20 bg-azure-500/5'
                        : 'border border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className={`mt-1 ${r.highlight ? 'text-azure-400' : 'text-accent-400'}`}>
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">{r.title}</h4>
                      <p className="text-sm text-neutral-400">{r.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Image + Overlay Stat */}
          <div className="flex-1 w-full max-w-lg relative">
            <div className="glow-border shadow-2xl">
              <div className="glow-spinner" />
              <div className="glow-content relative">
                <img
                  src="https://images.unsplash.com/photo-1565891741441-64926e441838?w=600&h=700&fit=crop&q=80"
                  alt="Modern warehouse operations"
                  className="w-full h-[480px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

                {/* Overlaid Stats */}
                <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                  <div className="flex-1 rounded-xl bg-[#0A0A0A]/90 backdrop-blur border border-white/10 p-4 text-center">
                    <span className="block text-2xl font-display font-semibold text-azure-400">99.9%</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">Uptime</span>
                  </div>
                  <div className="flex-1 rounded-xl bg-[#0A0A0A]/90 backdrop-blur border border-white/10 p-4 text-center">
                    <span className="block text-2xl font-display font-semibold text-accent-400">40%</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">Cost Reduction</span>
                  </div>
                  <div className="flex-1 rounded-xl bg-[#0A0A0A]/90 backdrop-blur border border-white/10 p-4 text-center">
                    <span className="block text-2xl font-display font-semibold text-green-400">2x</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">Faster</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
