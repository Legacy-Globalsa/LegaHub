import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Globe, Users, Zap } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: 98, suffix: '%', label: 'Operational Efficiency', color: 'azure' },
  { icon: Globe, value: 150, suffix: '+', label: 'Enterprise Clients', color: 'accent' },
  { icon: Users, value: 500, suffix: '+', label: 'Team Members', color: 'azure' },
  { icon: Zap, value: 24, suffix: '/7', label: 'Real-Time Monitoring', color: 'accent' },
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const step = Math.max(1, Math.floor(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setCount(current);
          }, 30);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl font-display font-semibold tracking-tight text-white">
      {count}
      <span className="text-azure-400">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-20 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="relative group text-center p-8 rounded-2xl bg-neutral-900/30 border border-white/5 hover:border-white/10 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                    stat.color === 'azure'
                      ? 'bg-azure-500/10 text-azure-400 border border-azure-500/20'
                      : 'bg-accent-500/10 text-accent-400 border border-accent-500/20'
                  }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <p className="text-sm text-neutral-500 mt-2 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
