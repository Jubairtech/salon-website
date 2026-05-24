import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUtils';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Hair', 'Skin', 'Makeup', 'Grooming'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="services" className="bg-white py-20 px-6 scroll-mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
              — Premium Offerings —
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight">
              Our High-End <em className="italic text-gold-dark font-normal">Beauty Services</em>
            </h2>
            <p className="font-sans text-stone-500 font-light text-sm sm:text-base mt-3 max-w-lg leading-relaxed">
              From everyday precision grooming to royal bridal overhauls—every treatment is custom engineered to maximize absolute radiance.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap gap-2.5 bg-cream p-1.5 rounded-lg border border-cream-dark/50 self-start lg:self-end">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm tracking-wider font-medium uppercase rounded-md transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-gold to-gold-dark text-white shadow-md'
                    : 'text-charcoal hover:text-gold hover:bg-cream-dark/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid in Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((svc, index) => {
            // Asymmetric bento sizing mapping:
            // Let index 0 (Hair Styling) and index 3 (Bridal Makeup) span 2 columns on lg screens.
            const isWide = index === 0 || index === 3;
            
            // Asymmetric color theme mapping inspired directly by bento sample:
            let cardBg = "bg-white border-zinc-200 text-zinc-900";
            let tagColor = "bg-zinc-100 text-zinc-800 border-zinc-200";
            let subtextStyle = "text-zinc-500";
            let arrowWrapper = "bg-zinc-100 text-zinc-900";
            let isDark = false;

            if (index === 0) {
              // Primary image/dark theme bento showcase block
              cardBg = "bg-zinc-900 border-zinc-800 text-white shadow-xl";
              tagColor = "bg-gold text-white border-gold-dark";
              subtextStyle = "text-zinc-300";
              arrowWrapper = "bg-zinc-800 text-gold-light";
              isDark = true;
            } else if (index === 2) {
              // Indigo showcase card
              cardBg = "bg-indigo-600 border-indigo-700 text-white shadow-xl hover:bg-indigo-700";
              tagColor = "bg-indigo-500 text-white border-indigo-400";
              subtextStyle = "text-indigo-100";
              arrowWrapper = "bg-indigo-500 text-white";
              isDark = true;
            } else if (index === 5) {
              // Emerald highlight block
              cardBg = "bg-emerald-50 border-emerald-100 text-zinc-900";
              tagColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
              subtextStyle = "text-zinc-600";
              arrowWrapper = "bg-emerald-200 text-emerald-800";
            } else if (index === 7) {
              // Secondary dark card
              cardBg = "bg-zinc-900 border-zinc-800 text-white shadow-lg";
              tagColor = "bg-zinc-800 text-gold-light border-zinc-700";
              subtextStyle = "text-zinc-300";
              arrowWrapper = "bg-zinc-800 text-white";
              isDark = true;
            }

            return (
              <div
                key={svc.id}
                onClick={() => onSelectService(svc.title)}
                className={`group ${cardBg} ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                } rounded-3xl overflow-hidden border hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 cursor-pointer flex flex-col justify-between`}
              >
                {/* Product/Service Image Cover */}
                <div className={`relative ${isWide ? 'h-52 sm:h-60' : 'h-48 sm:h-52'} overflow-hidden flex-shrink-0 bg-stone-100`}>
                  <img
                    src={getOptimizedImageUrl(svc.image, isWide ? 800 : 500, 80)}
                    srcSet={getImageSrcSet(svc.image, [320, 480, 640, 800, 1024], 75)}
                    sizes={isWide ? "(max-width: 768px) 100vw, (max-width: 1024px) 70vw, 600px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"}
                    alt={svc.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay Badge */}
                  {svc.tag && (
                    <span className={`absolute top-4 left-4 inline-block backdrop-blur-sm border text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full ${tagColor}`}>
                      {svc.tag}
                    </span>
                  )}

                  {/* Price tag */}
                  {svc.price && (
                    <span className="absolute bottom-4 right-4 inline-block bg-white text-zinc-900 text-xs font-semibold tracking-wider px-3 py-1 rounded-full shadow-md border border-zinc-100">
                      Starting {svc.price}
                    </span>
                  )}
                </div>

                {/* Service Details */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl filter drop-shadow">{svc.icon}</span>
                      <span className={`text-[10px] tracking-widest font-semibold uppercase ${isDark ? 'text-gold-light' : 'text-gold-dark'}`}>
                        {svc.category}
                      </span>
                    </div>
                    
                    <h3 className={`font-serif text-xl sm:text-2xl font-light mb-2`}>
                      {svc.title}
                    </h3>
                    
                    <p className={`text-xs leading-relaxed font-light ${subtextStyle} min-h-[3rem]`}>
                      {svc.description}
                    </p>
                  </div>

                  <div className={`flex items-center justify-between mt-4 pt-4 border-t ${isDark ? 'border-zinc-800' : 'border-zinc-100'}`}>
                    <span className={`text-[11px] font-semibold tracking-widest uppercase group-hover:translate-x-1 transition-transform ${isDark ? 'text-gold' : 'text-gold-dark'}`}>
                      Reserve Service
                    </span>
                    <div className={`w-9 h-9 rounded-full ${arrowWrapper} group-hover:scale-110 flex items-center justify-center transition-all duration-300`}>
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
