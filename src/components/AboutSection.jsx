import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BRAND } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function AboutSection({ onPlanEvent }) {
  return (
    <section
      id="about-us"
      className="relative bg-white text-[#0F172A] py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-light opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Split-screen Editorial Photography Collage */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              {/* Main Event Photograph */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.14)] aspect-[4/4.3] bg-slate-900">
                <img
                  src="/images/corporate-event.jpg"
                  alt="Corporate conference attendees applauding during a keynote session managed by EVEN8OK"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/65 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00528A]">
                      {BRAND.legalName}
                    </p>
                    <p className="font-display text-sm font-bold text-[#0F172A] mt-0.5">
                      Precision Strategy to Live Execution
                    </p>
                  </div>
                </div>
              </div>

              {/* Secondary Overlapping Strategy Photo */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-56 md:w-64 rounded-2xl overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]">
                <img
                  src="/images/presentation.jpg"
                  alt="EVEN8OK event strategy and planning team reviewing timelines"
                  className="w-full h-40 object-cover"
                />
                <div className="bg-[#080A0F] text-white px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide">20+ Cities</span>
                  <span className="text-xs font-bold text-[#F97316]">Pan-India</span>
                </div>
              </div>

              {/* Subtle Orange Architectural Frame */}
              <div className="hidden lg:block -z-10 absolute -top-5 -left-5 w-36 h-36 rounded-3xl border-2 border-[#F97316]/35" />
            </div>
          </Reveal>

          {/* Right: Editorial Narrative & Verified Highlights */}
          <Reveal delay={120} className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F97316]/10 border border-[#F97316]/25 text-[#EA580C] text-xs font-bold uppercase tracking-[0.16em] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About EVEN8OK</span>
            </div>

            <p className="font-display text-xl sm:text-2xl font-semibold text-[#00528A] mb-2">
              We Don&apos;t Just Manage Events.
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.08] mb-6">
              We Create Experiences.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              At EVEN8OK, we specialize in planning, managing, and executing conferences,
              corporate meetings, exhibitions, award ceremonies, product launches, dealer meets,
              leadership summits, and business events of every scale. Every successful event begins
              with a great strategy. Our experienced team handles every detail—from concept
              development and venue planning to production, technology, logistics, registrations,
              hospitality, and on-ground execution—allowing you to focus on what matters most:
              your audience.
            </p>

            {/* Key Business Highlights */}
            <div className="mb-9">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">
                Highlights
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F6F7F9] border border-slate-200/80 hover:border-[#F97316]/45 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0" />
                    <span className="text-sm font-semibold text-[#0F172A]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#our-services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#080A0F] hover:bg-[#00528A] text-white font-semibold text-sm transition-colors duration-300"
              >
                <span>Discover Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onPlanEvent()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#F97316] text-[#0F172A] hover:text-[#EA580C] font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Talk to Experts</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
