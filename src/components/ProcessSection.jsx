import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = PROCESS_STEPS[activeIdx];

  return (
    <section
      id="our-process"
      className="relative bg-[#080A0F] text-white py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
            Our Process
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08]">
            Our Event Journey
          </h2>
          <p className="text-white/65 mt-4 text-base leading-relaxed">
            A disciplined five-stage methodology engineered to take every corporate event from
            initial discovery to measurable post-event ROI.
          </p>
        </Reveal>

        {/* Interactive 5-Step Horizontal Timeline Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#F97316] border-[#F97316] text-white shadow-[0_14px_34px_rgba(249,115,22,0.35)]'
                    : isPast
                    ? 'bg-white/[0.06] border-[#F97316]/40 text-white'
                    : 'bg-[#0F131B] border-white/10 text-white/75 hover:border-white/25 hover:text-white'
                }`}
              >
                <span
                  className={`font-display text-xs font-bold uppercase tracking-[0.2em] block mb-2 ${
                    isActive ? 'text-white/90' : 'text-[#F97316]'
                  }`}
                >
                  Step {item.step}
                </span>
                <span className="font-display text-lg font-bold block">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Spotlight Panel */}
        <div className="rounded-3xl border border-white/15 bg-[#0F131B] p-8 sm:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-[0.18em] text-[#009BD6] mb-4">
                <span>Phase {activeStep.step}</span>
                <span>&bull;</span>
                <span>{activeStep.title}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white leading-snug mb-4">
                {activeStep.headline}
              </h3>
              <p className="text-white/70 text-base leading-relaxed">
                {activeStep.details}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#080A0F] rounded-2xl border border-white/10 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45 mb-4">
                Stage Deliverables
              </p>
              <ul className="space-y-3">
                {activeStep.deliverables.map((del) => (
                  <li
                    key={del}
                    className="flex items-center gap-3 text-sm font-medium text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
