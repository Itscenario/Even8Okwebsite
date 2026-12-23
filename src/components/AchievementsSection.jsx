import { ACHIEVEMENTS } from '../data/even8okData';
import { AnimatedCounter, Reveal } from './Reveal';

export default function AchievementsSection() {
  return (
    <section
      id="our-work"
      className="relative bg-[#080A0F] text-white py-20 lg:py-28 border-y border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />
      <div
        className="absolute -top-24 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              Verified Track Record
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Scale That Delivers Confidence.
            </h2>
          </div>
          <p className="text-white/65 max-w-md text-sm sm:text-base leading-relaxed">
            Consistent enterprise execution across India—from intimate boardroom leadership
            meets to multi-thousand delegate medical and corporate conferences.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 90}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-[#0F131B] p-7 hover:border-[#F97316]/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/40">
                    0{idx + 1}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F97316] group-hover:scale-150 transition-transform" />
                </div>

                <div className="font-display text-5xl sm:text-6xl font-bold text-white tracking-tight mb-3">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>

                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {stat.label}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">{stat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
