import { Boxes, ScanLine, ShieldAlert, RefreshCw, Gauge, Cloud } from 'lucide-react';

const features = [
  {
    icon: Boxes,
    title: 'Multi-Warehouse Management',
    desc: 'Centralized control across multiple warehouse locations with unified inventory views and cross-facility transfers.',
  },
  {
    icon: ScanLine,
    title: 'Barcode & RFID Tracking',
    desc: 'Instant scanning and identification of every item in your warehouse — from receiving to shipping.',
  },
  {
    icon: ShieldAlert,
    title: 'Expiry & Compliance Alerts',
    desc: 'Automated notifications for product expirations, safety compliance, and regulatory requirements.',
  },
  {
    icon: RefreshCw,
    title: 'Automated Reordering',
    desc: 'Smart reorder points that trigger purchase orders automatically when stock reaches defined thresholds.',
  },
  {
    icon: Gauge,
    title: 'Performance Dashboards',
    desc: 'Real-time KPIs, throughput metrics, and operational scorecards accessible from any device.',
  },
  {
    icon: Cloud,
    title: 'Cloud-Native Platform',
    desc: 'Built for scale with enterprise-grade security, 99.9% uptime SLA, and seamless API integrations.',
  },
];

export default function TechShowcase() {
  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] ring-1 uppercase tracking-tight font-semibold bg-azure-500/10 text-azure-400 ring-azure-500/20 mb-6">
            Platform Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white font-display mb-6">
            Built with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-azure-400 to-accent-300">
              precision
            </span>
          </h2>
          <p className="text-lg text-neutral-400">
            Every feature is designed to eliminate friction, boost visibility, and put you in
            control of your operations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-2xl border border-white/5 bg-neutral-900/30 hover:bg-neutral-900/60 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-azure-500/10 border border-azure-500/20 flex items-center justify-center text-azure-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white mb-1.5 tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
