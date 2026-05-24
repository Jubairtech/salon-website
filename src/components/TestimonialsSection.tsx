import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { TESTIMONIALS } from '../data';

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="testimonials" className="bg-cream py-20 px-6 overflow-hidden scroll-mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
              — Glowing Reviews —
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight">
              Feedback From <em className="italic text-gold-dark font-normal">Our Clients</em>
            </h2>
            <p className="font-sans text-stone-500 font-light text-sm sm:text-base mt-2 max-w-md">
              Discover real experiences of multi-ethnic brides and beauty enthusiasts who trust our artistic room.
            </p>
          </div>

          {/* Nav arrows on desktop */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 rounded-full border border-gold-light text-gold-dark bg-white hover:bg-gold hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-sm"
              aria-label="Scroll reviews left"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 rounded-full border border-gold-light text-gold-dark bg-white hover:bg-gold hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-sm"
              aria-label="Scroll reviews right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable track with hiding scrollbar */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none scroll-smooth -mx-6 px-6"
          style={{ scrollbarWidth: 'none' }}
        >
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="min-w-[280px] sm:min-w-[340px] max-w-[360px] bg-white rounded-2xl p-8 border border-cream-dark/50 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-300 snap-start flex-shrink-0 flex flex-col justify-between relative"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute top-4 right-8 font-serif text-[110px] text-cream-dark/40 font-semibold select-none leading-none pointer-events-none italic">
                “
              </span>

              <div className="relative">
                {/* Stars */}
                <div className="flex gap-0.5 text-gold mb-4 z-10">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} size={13} fill="currentColor" />
                  ))}
                </div>

                <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed italic pr-6 min-h-[90px]">
                  "{review.text}"
                </p>
              </div>

              {/* Author details */}
              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-cream-dark/50 z-10">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${review.avatarBg} flex items-center justify-center font-serif text-charcoal font-semibold shadow-inner`}>
                  {review.avatarInitial}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-charcoal">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-stone-400 tracking-wide font-medium">
                    {review.service} · <span className="text-emerald-600 font-semibold">✓ Verified</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Swipe indicator label on small screen sizes */}
        <div className="text-center md:hidden text-[10px] tracking-widest text-stone-400 uppercase mt-2">
          Swipe left / right to scroll
        </div>
      </div>
    </section>
  );
}
