import { useState } from 'react';
import { ArrowUpRight, Eye, MapPin, X } from 'lucide-react';
import { FEATURED_EVENTS } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function FeaturedEventsSection({ onPlanEvent }) {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <section
      id="featured-events"
      className="relative bg-[#080A0F] text-white py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
              Event Portfolio
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08]">
              Featured Productions &amp;{' '}
              <span className="text-[#009BD6]">Live Showcases.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: '/images/promo-blue-white.jpg',
                title: 'EVEN8OK Live Event & Exhibition Showcase',
              })
            }
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#F97316]" />
            <span>View Official Event Collage</span>
          </button>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-7">
          {FEATURED_EVENTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <article className="group h-full flex flex-col rounded-3xl border border-white/10 bg-[#0F131B] overflow-hidden hover:border-[#F97316]/50 transition-all duration-300">
                <div
                  onClick={() =>
                    setLightboxImage({ src: item.image, title: item.title })
                  }
                  className="relative aspect-[16/11] overflow-hidden bg-slate-900 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.featuredCrop} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F131B] via-transparent to-black/20" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#080A0F]/80 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    {item.category}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-white/55 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#009BD6]" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed mb-5">
                      {item.summary}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-white/80"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onPlanEvent(item.category)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#F97316] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Plan a Similar Event</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0F131B] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h4 className="font-display text-base sm:text-lg font-bold text-white">
                {lightboxImage.title}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F97316] flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-black flex items-center justify-center p-2">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[74vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
