import {
  CheckSquare,
  Compass,
  Cpu,
  PiggyBank,
  Sparkles,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/even8okData';
import { Reveal } from './Reveal';

const ICONS = [Compass, Sparkles, CheckSquare, Cpu, Users, PiggyBank];

export default function WhyChooseUsSection({ onPlanEvent }) {
  return (
    <section
      id="why-choose-us"
      className="relative bg-white text-[#0F172A] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Callout Strip (from #planning on even8ok.com) */}
        <Reveal className="mb-20">
          <div className="relative rounded-3xl bg-[#080A0F] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
            <div
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 88% 20%, #F97316 0%, transparent 45%), radial-gradient(circle at 12% 85%, #009BD6 0%, transparent 45%)',
              }}
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
                  Let&apos;s Build Something Remarkable Together
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
                  Planning Your Next Conference?
                </h2>
                <p className="text-white/75 text-base leading-relaxed">
                  Whether you&apos;re organizing a leadership summit, medical conference, product
                  launch, or corporate event, EVEN8OK is ready to make it extraordinary.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onPlanEvent()}
                  className="inline-flex items-center justify-center px-7 py-4 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm sm:text-base shadow-[0_12px_30px_rgba(249,115,22,0.38)] transition-all duration-300 cursor-pointer"
                >
                  Get Started Today
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Heading */}
        <Reveal className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.08]">
            Why Brands Trust <span className="text-[#00528A]">EVEN8OK</span>
          </h2>
        </Reveal>

        {/* 6 Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((card, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={card.title} delay={idx * 70}>
                <div className="group h-full rounded-3xl border border-slate-200 bg-[#F6F7F9] hover:bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] hover:border-[#F97316]/45">
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 group-hover:bg-[#F97316] group-hover:border-[#F97316] flex items-center justify-center text-[#00528A] group-hover:text-white transition-colors duration-300 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-sm font-bold text-slate-300 group-hover:text-[#F97316] transition-colors">
                      {card.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
