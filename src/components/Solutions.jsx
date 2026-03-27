import { Route, Layers, Warehouse, BarChart3, BrainCircuit } from 'lucide-react';

const solutions = [
  {
    icon: Route,
    title: 'Supply Chain Management',
    desc: 'From procurement to delivery, LEGAHUB ensures efficient, transparent, and cost-effective supply chain solutions tailored to your business needs.',
    color: 'azure',
  },
  {
    icon: Layers,
    title: 'Smart Inventory Systems',
    desc: 'Leverage AI-powered inventory management to track stock levels in real time, forecast demand, and prevent overstocking or shortages.',
    color: 'accent',
  },
  {
    icon: Warehouse,
    title: 'Warehouse Automation',
    desc: 'Automated warehouse solutions that enhance storage, picking, and dispatch efficiency, reduce human error, and save operational costs.',
    color: 'neutral',
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] ring-1 uppercase tracking-tight font-semibold bg-azure-500/10 text-azure-400 ring-azure-500/20 mb-6">
            Comprehensive Suite
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white font-display mb-6">
            Engineered for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
              efficiency.
            </span>
          </h2>
          <p className="text-lg text-neutral-400">
            From procurement to predictive analytics, our integrated platform provides end-to-end
            visibility and control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Standard Cards */}
          {solutions.map((s, i) => {
            const Icon = s.icon;
            const colorMap = {
              azure: {
                bg: 'bg-azure-500/10',
                border: 'border-azure-500/20',
                text: 'text-azure-400',
                glow: 'from-azure-500/5',
              },
              accent: {
                bg: 'bg-accent-500/10',
                border: 'border-accent-500/20',
                text: 'text-accent-400',
                glow: 'from-accent-500/5',
              },
              neutral: {
                bg: 'bg-white/5',
                border: 'border-white/10',
                text: 'text-white',
                glow: 'from-white/5',
              },
            };
            const c = colorMap[s.color];
            return (
              <div
                key={i}
                className="group relative rounded-2xl bg-neutral-900/40 border border-white/5 p-8 hover:bg-neutral-900/80 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${c.glow} to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl ${c.bg} ${c.border} border flex items-center justify-center ${c.text} mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-3 tracking-tight">{s.title}</h3>
                  <p className="text-base text-neutral-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}

          {/* Wide Card: Data Analytics */}
          <div className="group relative rounded-2xl bg-neutral-900/40 border border-white/5 p-8 hover:bg-neutral-900/80 transition-all duration-300 lg:col-span-2 overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-azure-500/10 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white mb-3 tracking-tight">
                  Data Analytics & Reporting
                </h3>
                <p className="text-base text-neutral-400 leading-relaxed">
                  Gain actionable insights through real-time dashboards, predictive analytics, and
                  inventory trend reports to make data-driven decisions.
                </p>
              </div>

              {/* Mini Dashboard Mockup */}
              <div className="w-full sm:w-64 h-32 rounded-xl bg-[#050505] border border-white/10 p-4 relative flex flex-col justify-end overflow-hidden group-hover:border-azure-500/30 transition-colors">
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <span className="text-[10px] text-neutral-500 font-medium uppercase">
                    Efficiency Rate
                  </span>
                  <span className="text-xs text-azure-400 font-mono">+24%</span>
                </div>
                <div className="flex items-end gap-2 h-12 w-full">
                  {[30, 50, 40, 70, 80].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1/5 rounded-t-sm ${
                        i === 3
                          ? 'bg-azure-500/50 relative'
                          : 'bg-white/5'
                      }`}
                      style={{ height: `${h}%` }}
                    >
                      {i === 3 && (
                        <div className="absolute -top-1 left-0 right-0 h-1 bg-azure-400 rounded-t-sm shadow-[0_0_10px_#38bdf8]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Card */}
          <div className="group relative rounded-2xl border-gradient-azure bg-[#0A0A0A] p-8 hover:-translate-y-1 transition-transform">
            <div className="absolute inset-0 bg-azure-500/5 rounded-2xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-azure-500/20 border border-azure-500/30 flex items-center justify-center text-azure-400 mb-6 shadow-[0_0_20px_rgba(0,111,132,0.3)] group-hover:rotate-12 transition-transform">
                <BrainCircuit className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium text-white mb-3 tracking-tight">
                Innovation & AI Integration
              </h3>
              <p className="text-base text-neutral-400 leading-relaxed">
                We embed artificial intelligence, machine learning, and advanced technology across
                our solutions to optimize logistics, automate processes, and ensure maximum
                efficiency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
