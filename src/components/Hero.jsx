import {
  ArrowRight,
  Package,
  Cpu,
  BarChart2,
  Truck,
  Boxes,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col lg:flex-row items-center gap-16">
        {/* Hero Content */}
        <div className="flex-1 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium bg-white/5 text-neutral-300 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-azure-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-azure-500" />
            </span>
            A Division of Legacy Global Commercial Services Co.
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[1.1] mb-6 font-display">
            Smart Supply Chain. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-azure-400 to-azure-200">
              Intelligent
            </span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-200">
              Inventory.
            </span>
          </h1>

          <p className="text-lg text-neutral-400 max-w-2xl leading-relaxed mb-10">
            LEGAHUB is revolutionizing supply chain management and inventory solutions in Saudi
            Arabia. We combine innovation, AI-driven systems, and advanced technology to help
            businesses streamline operations, reduce costs, and optimize efficiency.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#solutions"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,111,132,0.3)]"
            >
              <span className="absolute inset-[-100%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#006f84_100%)]" />
              <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-sm font-medium text-white transition-colors duration-300">
                Explore Solutions
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              Contact Sales
            </a>
          </div>
        </div>

        {/* Hero Graphic — Dashboard Mockup */}
        <div className="flex-1 relative hidden lg:flex flex-col gap-4 w-full max-w-lg">
          {/* Main Dashboard Card */}
          <div className="border-gradient-azure rounded-2xl bg-[#0A0A0A]/80 backdrop-blur-xl p-6 shadow-2xl overflow-hidden relative">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="heroGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#heroGrid)" />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Top Bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-[10px] text-neutral-600 font-mono">legahub-dashboard v2.4</span>
              </div>

              {/* Metric Row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <Package className="w-4 h-4 text-azure-400" strokeWidth={1.5} />
                    <span className="text-[10px] text-green-400 font-mono flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" />12%
                    </span>
                  </div>
                  <span className="text-lg font-display font-semibold text-white">2,847</span>
                  <span className="block text-[10px] text-neutral-500 mt-0.5">Active SKUs</span>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <Truck className="w-4 h-4 text-accent-400" strokeWidth={1.5} />
                    <span className="text-[10px] text-green-400 font-mono flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" />8%
                    </span>
                  </div>
                  <span className="text-lg font-display font-semibold text-white">156</span>
                  <span className="block text-[10px] text-neutral-500 mt-0.5">In Transit</span>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <Boxes className="w-4 h-4 text-azure-400" strokeWidth={1.5} />
                    <span className="text-[10px] text-green-400 font-mono flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" />24%
                    </span>
                  </div>
                  <span className="text-lg font-display font-semibold text-white">98.7%</span>
                  <span className="block text-[10px] text-neutral-500 mt-0.5">Fill Rate</span>
                </div>
              </div>

              {/* Chart Area */}
              <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-azure-400" strokeWidth={1.5} />
                    <span className="text-xs text-neutral-400 font-medium">Throughput Analytics</span>
                  </div>
                  <span className="text-xs text-azure-400 font-mono font-medium">+24.5%</span>
                </div>
                {/* Bar Chart */}
                <div className="flex items-end gap-[6px] h-24">
                  {[35, 52, 45, 68, 58, 72, 65, 78, 85, 70, 92, 88].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t transition-all duration-500 ${
                        i >= 9
                          ? 'bg-gradient-to-t from-azure-500/60 to-azure-400/80 shadow-[0_0_8px_rgba(56,189,248,0.3)]'
                          : 'bg-white/[0.06] hover:bg-white/[0.1]'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-[9px] text-neutral-600">Jan</span>
                  <span className="text-[9px] text-neutral-600">Jun</span>
                  <span className="text-[9px] text-neutral-600">Dec</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Two small cards */}
          <div className="grid grid-cols-2 gap-4">
            {/* Status Pill */}
            <div className="rounded-xl border border-white/10 bg-[#0A0A0A]/90 backdrop-blur p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">
                  System Status
                </span>
                <span className="text-xs text-white font-medium">All Systems Active</span>
              </div>
            </div>

            {/* AI Insight */}
            <div className="rounded-xl border border-azure-500/20 bg-azure-500/5 backdrop-blur p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-azure-500/10 border border-azure-500/20 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-azure-400" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-medium">
                  AI Prediction
                </span>
                <span className="text-xs text-azure-300 font-medium">Demand surge in 3d</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
