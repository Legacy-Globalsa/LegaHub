import { ClipboardList, Settings, Rocket, HeadphonesIcon } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Assessment & Planning',
    desc: 'We analyze your current supply chain, identify bottlenecks, and design a tailored optimization strategy.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'System Integration',
    desc: 'Our team deploys AI-powered inventory and logistics systems, seamlessly integrating with your existing infrastructure.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Launch & Optimize',
    desc: 'Go live with real-time dashboards, automated workflows, and predictive analytics driving continuous improvement.',
  },
  {
    icon: HeadphonesIcon,
    step: '04',
    title: 'Ongoing Support',
    desc: 'Dedicated account management, 24/7 monitoring, and regular performance reviews to keep your operations at peak efficiency.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative border-t border-white/5 bg-neutral-900/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] ring-1 uppercase tracking-tight font-semibold bg-accent-500/10 text-accent-400 ring-accent-500/20 mb-6">
            Our Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white font-display mb-6">
            How It{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">
              Works
            </span>
          </h2>
          <p className="text-lg text-neutral-400">
            A proven methodology that transforms your supply chain from legacy to leading-edge in
            four streamlined phases.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line — centered with 64px icon (top-8 = 32px center) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-azure-500/30 via-accent-500/30 to-azure-500/30" />

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="relative group">
                {/* Step number + icon */}
                <div className="relative flex flex-col items-center mb-6">
                  <div className="w-16 h-16 rounded-2xl border border-white/10 bg-[#0A0A0A] flex items-center justify-center text-azure-400 group-hover:border-azure-500/40 group-hover:shadow-[0_0_30px_rgba(0,111,132,0.2)] transition-all z-10">
                    <Icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-azure-500/20 border border-azure-500/30 flex items-center justify-center text-[11px] font-bold text-azure-300 font-display z-20">
                    {s.step}
                  </span>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-lg font-medium text-white mb-2 tracking-tight">{s.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
