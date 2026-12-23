import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/even8okData';
import { Reveal } from './Reveal';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonial"
      className="relative bg-white text-[#0F172A] py-24 lg:py-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316] mb-3">
                Testimonial
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-tight">
                What Our Clients Say
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-slate-300 hover:border-[#080A0F] hover:bg-[#080A0F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-slate-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative rounded-3xl bg-[#F6F7F9] border border-slate-200 p-8 sm:p-14 lg:p-16">
            <Quote className="w-12 h-12 text-[#F97316]/30 mb-6" />

            <span className="inline-block px-3 py-1 rounded-full bg-[#00528A]/10 text-[#00528A] text-xs font-bold uppercase tracking-[0.14em] mb-6">
              {current.tag}
            </span>

            <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#0F172A] leading-[1.32] mb-10 max-w-4xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200">
              <div>
                <p className="font-display text-lg font-bold text-[#0F172A]">
                  {current.author}
                </p>
                <p className="text-sm text-slate-500">{current.role}</p>
              </div>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.author}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Select testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === index ? 'w-8 bg-[#F97316]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
