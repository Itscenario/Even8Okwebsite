import { ArrowDown, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { BRAND } from '../data/even8okData';
import { AnimatedCounter } from './Reveal';

export default function HeroSection({ onPlanEvent }) {
  const scrollToServices = () => {
    const el = document.querySelector('#our-services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-[#080A0F] text-white overflow-hidden pt-24 pb-20"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/banner.jpg"
        className="absolute inset-0 w-full h-full object-cover scale-[1.02] opacity-55"
        aria-hidden="true"
      >
        <source src="/videos/hero-conference.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(110deg, rgba(8,10,15,0.95) 0%, rgba(8,10,15,0.78) 52%, rgba(0,82,138,0.38) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 25%, rgba(249,115,22,0.14) 0%, transparent 45%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A0F] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md mb-8">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-white/90">
              {BRAND.name} &bull; {BRAND.tagline}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-bold leading-[1.04] tracking-tight text-white mb-7">
            Perfectly Planned.{' '}
            <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-[#FB923C] to-white">
              Flawlessly Executed.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/78 leading-relaxed max-w-2xl mb-10 font-normal">
            From corporate conferences to large-scale events, EVEN8OK transforms ideas into
            memorable experiences with precision, creativity, and seamless execution.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-14">
            <button
              type="button"
              onClick={() => onPlanEvent()}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-base shadow-[0_14px_34px_rgba(249,115,22,0.38)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={scrollToServices}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.14] text-white font-semibold text-base backdrop-blur-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <Compass className="w-5 h-5 text-[#009BD6]" />
              <span>Explore Services</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/15 max-w-3xl">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={2000} suffix="+" duration={1600} />
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">Events Managed</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={100} suffix="k+" duration={1600} />
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">Attendees Served</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={20} suffix="+" duration={1600} />
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">Cities Covered</p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#F97316]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Noida &amp; Pan-India</span>
              </div>
              <p className="text-xs text-white/65 mt-1">{BRAND.legalName}</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about-us"
        aria-label="Scroll to About Us"
        className="hidden md:flex items-center gap-2 absolute bottom-7 right-8 z-10 text-xs uppercase tracking-[0.2em] text-white/55 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
