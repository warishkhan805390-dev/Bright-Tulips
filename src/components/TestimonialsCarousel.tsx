import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { STUDENT_TESTIMONIALS } from '../data/schoolData';

export function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkMedia = () => setIsDesktop(window.innerWidth >= 768);
    checkMedia();
    window.addEventListener('resize', checkMedia);
    return () => window.removeEventListener('resize', checkMedia);
  }, []);

  const visibleCount = isDesktop ? 2 : 1;
  const maxStart = Math.max(0, STUDENT_TESTIMONIALS.length - visibleCount);
  const safeStart = Math.min(startIndex, maxStart);

  const visibleTestimonials = STUDENT_TESTIMONIALS.slice(
    safeStart,
    safeStart + visibleCount
  );

  const totalPages = maxStart + 1;

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E2A47] [text-wrap:balance]">
            What Our Students Say
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Voices from our scholars and families across Primary, Middle, and Secondary School.
          </p>
        </div>

        {/* Carousel Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7"
            >
              <div>
                {/* Header Row: Stars + Name + Avatar */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#0E2A47]">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500">
                      {item.grade}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${item.avatarTone}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                </div>

                {/* Quote Body */}
                <blockquote className="mt-5 rounded-lg bg-white border border-slate-200/80 p-4 sm:p-5 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots & Arrow Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0E2A47] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonial pages">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const isActive = idx === safeStart;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Testimonial page ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className="flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      isActive ? 'w-5 bg-[#0E2A47]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0E2A47] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
