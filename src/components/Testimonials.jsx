import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'LEGAHUB transformed our warehouse operations completely. We saw a 40% reduction in fulfillment time within the first quarter.',
    author: 'Ahmed Al-Rashid',
    role: 'COO, Al-Rashid Trading Co.',
  },
  {
    quote:
      'The real-time analytics and predictive insights have given us an edge we never had before. We can anticipate demand shifts weeks in advance.',
    author: 'Sarah Al-Mutairi',
    role: 'VP of Logistics, Gulf Distribution',
  },
  {
    quote:
      'Their team understood our unique challenges from day one. The integration was seamless, and the results speak for themselves.',
    author: 'Mohammed Al-Harbi',
    role: 'Supply Chain Director, Riyadh Industries',
  },
  {
    quote:
      'We reduced inventory carrying costs by 35% in the first six months. The AI-powered demand forecasting is incredibly accurate.',
    author: 'Fatimah Al-Zahra',
    role: 'Head of Operations, Madinah Logistics',
  },
  {
    quote:
      'The multi-warehouse visibility alone was worth the investment. We now manage three facilities from a single dashboard.',
    author: 'Khalid Al-Otaibi',
    role: 'Warehouse Director, National Freight Co.',
  },
  {
    quote:
      'LEGAHUB\'s automated reordering system eliminated stockouts entirely. Our customer satisfaction scores have never been higher.',
    author: 'Noura Al-Saud',
    role: 'CEO, Al-Saud Retail Group',
  },
  {
    quote:
      'From onboarding to full deployment, everything was handled professionally. Their support team is world-class.',
    author: 'Tariq Al-Ghamdi',
    role: 'CTO, Eastern Province Trading',
  },
  {
    quote:
      'The barcode and RFID integration cut our receiving time in half. We process twice the volume with the same team.',
    author: 'Reem Al-Fahad',
    role: 'Operations Manager, Jeddah Port Services',
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="flex-shrink-0 w-[380px] group relative rounded-2xl bg-neutral-900/40 border border-white/5 p-8 hover:bg-neutral-900/60 transition-all duration-300 flex flex-col">
      <Quote className="w-8 h-8 text-azure-500/30 mb-4 flex-shrink-0" strokeWidth={1.5} />
      <p className="text-base text-neutral-300 leading-relaxed mb-6 flex-1">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-azure-500/30 to-accent-500/30 flex items-center justify-center text-white font-display font-semibold text-sm flex-shrink-0">
          {t.author
            .split(' ')
            .map((w) => w[0])
            .join('')}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{t.author}</p>
          <p className="text-xs text-neutral-500">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 4);
  const row2 = testimonials.slice(4);

  return (
    <section className="py-24 relative border-t border-white/5 bg-neutral-900/20 overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 px-6">
        <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] ring-1 uppercase tracking-tight font-semibold bg-accent-500/10 text-accent-400 ring-accent-500/20 mb-6">
          Client Stories
        </span>
        <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white font-display mb-6">
          Trusted by{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">
            industry leaders
          </span>
        </h2>
      </div>

      {/* Marquee Row 1 — scrolls left */}
      <div className="relative mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 animate-marquee-left hover:[animation-play-state:paused]">
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 — scrolls right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 animate-marquee-right hover:[animation-play-state:paused]">
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
