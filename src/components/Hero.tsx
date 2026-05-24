import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Star, CheckCircle } from 'lucide-react';
import { HERO_IMAGES } from '../data';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUtils';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[100vh] min-h-[100svh] flex items-center justify-start overflow-hidden">
      {/* Background Slideshow images with smooth cross-fades */}
      {HERO_IMAGES.map((imgUrl, idx) => (
        <div
          key={imgUrl}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIdx ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={getOptimizedImageUrl(imgUrl, 1600, 85)}
            srcSet={getImageSrcSet(imgUrl, [480, 768, 1024, 1280, 1600, 1920], 80)}
            sizes="100vw"
            alt={`Lumière Interior ${idx + 1}`}
            className="w-full h-full object-cover object-center scale-102 filter brightness-[0.8]"
            loading={idx === 0 ? "eager" : "lazy"}
            referrerPolicy="no-referrer"
          />
        </div>
      ))}

      {/* Extreme dark gradient overlay for optimal readability on mobile and wide screen */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-transparent z-10" />

      {/* Main Content Area */}
      <div className="relative max-w-7xl mx-auto px-6 w-full z-20 pt-28 pb-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gold/10 border border-gold/30 rounded-full mb-6 backdrop-blur-sm shadow-md animate-pulse-slow">
            <span className="text-[10px] sm:text-xs text-gold-light uppercase font-semibold tracking-[0.25em]">
              ✦ Premium Luxury Beauty Salon
            </span>
          </div>

          {/* Heading with styled Cormorant Garamond Serif */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-light text-white leading-[1.1] mb-6 tracking-wide">
            Where <em className="text-gold-light font-normal italic">Art</em> Meets Beauty.<br />
            Every Single Visit.
          </h1>

          <p className="font-sans text-stone-300 text-sm sm:text-base md:text-lg font-light leading-relaxed mb-8 max-w-lg">
            Our internationally trained specialists pamper you with passion, precision, and premium botanical formulas — sculpting hair, skin, and bridal perfection with elite care.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10">
            <button
              onClick={onBookClick}
              className="flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white font-semibold text-xs tracking-widest uppercase rounded-sm shadow-lg shadow-gold/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar size={15} /> Book Appointment
            </button>
            
            <a
              href="https://wa.me/918811038268?text=Hi%20Lumiere%20Beauty%20Studio!%20I'd%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-7 py-4 bg-[#25D366] hover:bg-emerald-600 text-white font-semibold text-xs tracking-widest uppercase rounded-sm shadow-lg shadow-emerald-500/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {/* WhatsApp custom SVG icon */}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>

            <a
              href="tel:8811038268"
              className="flex items-center justify-center gap-2 px-7 py-4 border border-white/30 hover:border-gold hover:text-gold text-white font-semibold text-xs tracking-widest uppercase rounded-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Phone size={14} /> Call 8811038268
            </a>
          </div>

          {/* Core Counters */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-md">
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-light text-gold-light leading-none block">
                500+
              </span>
              <span className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium mt-1 block">
                Happy Clients
              </span>
            </div>
            <div className="w-[1px] h-8 bg-white/10 self-center justify-self-center" />
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-light text-gold-light leading-none block">
                8+ Years
              </span>
              <span className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium mt-1 block">
                Excellence
              </span>
            </div>
            <div className="w-[1px] h-8 bg-white/10 self-center justify-self-center" />
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-light text-gold-light leading-none block">
                4.9 ★
              </span>
              <span className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium mt-1 block">
                Avg Rating
              </span>
            </div>
          </div>
        </div>

        {/* Floating cards — right side desktop only */}
        <div className="hidden lg:col-span-4 lg:flex flex-col gap-6 items-end justify-center">
          {/* Card 1 */}
          <div className="bg-charcoal-light/75 backdrop-blur-md border border-gold/20 rounded-xl p-5 w-64 shadow-xl transform translate-x-4">
            <span className="text-[9px] font-semibold tracking-widest text-gold uppercase mb-3 block">
              OUR EXPERT TEAM
            </span>
            <div className="flex -space-x-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-xs font-semibold text-white border-2 border-charcoal-light font-sans">A</div>
              <div className="w-8 h-8 rounded-full bg-gold-dark flex items-center justify-center text-xs font-semibold text-white border-2 border-charcoal-light font-sans">P</div>
              <div className="w-8 h-8 rounded-full bg-rose-nude flex items-center justify-center text-xs font-semibold text-white border-2 border-charcoal-light font-sans">R</div>
              <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center text-xs font-semibold text-white border-2 border-charcoal-light font-sans">S</div>
            </div>
            <p className="text-xs text-stone-300 leading-normal">
              12 senior beauty and styling specialists on duty today.
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-[10px] font-semibold text-emerald-400 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open Now
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-charcoal-light/75 backdrop-blur-md border border-gold/20 rounded-xl p-5 w-64 shadow-xl transform -translate-x-4">
            <div className="flex gap-0.5 text-gold mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill="currentColor" />
              ))}
            </div>
            <p className="text-xs text-white italic font-serif font-light leading-relaxed">
              "My bridal makeover was breathtaking. The team was so dedicated and artistic!"
            </p>
            <span className="text-[9px] font-semibold tracking-wider text-stone-400 uppercase mt-3 block">
              — ANANYA D., VERIFIED BRIDE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
