import React, { useState } from 'react';
import { ZoomIn, Eye, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUtils';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxImg, setLightboxImg] = useState<{ image: string; title: string; category: string } | null>(null);

  const tabs = ['All', 'Hair', 'Skin', 'Makeup', 'Grooming'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase() === activeTab.toLowerCase());

  return (
    <>
      <section id="gallery" className="bg-white py-20 px-6 scroll-mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
              — Our Portfolio —
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight mb-4">
              Visual <em className="italic text-gold-dark font-normal">Transformations</em>
            </h2>
            <p className="font-sans text-stone-500 font-light text-xs sm:text-sm leading-relaxed">
              Meticulously crafted masterpieces built directly in our luxury rooms. Click any transformation image to examine our artistic precision in high definition.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs tracking-wider font-semibold uppercase rounded-sm border transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-gold to-gold-dark text-white border-gold shadow-md shadow-gold/10'
                    : 'text-stone-500 border-stone-200 hover:text-gold hover:border-gold-light'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid Layout designed to be fluid on Mobile and extremely elegant on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxImg(item)}
                className="group relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden shadow-md cursor-pointer bg-stone-100 border border-stone-100"
              >
                <img
                  src={getOptimizedImageUrl(item.image, 600, 80)}
                  srcSet={getImageSrcSet(item.image, [320, 480, 640, 800, 1024], 75)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-all duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Modern subtle dark-fade overlay on hover */}
                <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest uppercase text-gold font-semibold mb-1 block">
                        {item.category}
                      </span>
                      <h4 className="font-serif text-lg text-white font-normal">
                        {item.title}
                      </h4>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-white shadow-xl">
                      <ZoomIn size={16} />
                    </div>
                  </div>
                </div>

                {/* Constant small indicator on mobile platforms */}
                <div className="absolute top-4 right-4 bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-sm text-white/90 text-[10px] tracking-wider uppercase font-semibold lg:hidden flex items-center gap-1">
                  <Eye size={12} className="text-gold" /> Tap to zoom
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://wa.me/918811038268?text=Hi%20Lumiere!%20I'd%20love%20to%20see%20more%20of%20your%20recent%20bridal%20or%20balayage%20portfolio%25"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-gold-dark hover:bg-gold-light/10 text-charcoal font-semibold text-xs tracking-widest uppercase rounded-sm transition-all"
            >
              See Real transformations on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* Premium Lightbox Modal for high-fidelity viewing of images */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4">
          {/* Backdrop click close */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={() => setLightboxImg(null)} />
          
          <div className="relative bg-charcoal-light border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden z-10 animate-scale-up">
            {/* Close trigger */}
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-charcoal/80 text-white/95 hover:bg-gold transition-colors flex items-center justify-center"
            >
              <X size={18} />
            </button>

            {/* High fidelity expanded picture */}
            <div className="relative w-full flex-grow overflow-hidden flex items-center justify-center p-2 bg-charcoal/20">
              <img
                src={getOptimizedImageUrl(lightboxImg.image, 1200, 90)}
                srcSet={getImageSrcSet(lightboxImg.image, [480, 768, 1024, 1200, 1600], 85)}
                sizes="(max-width: 1280px) 100vw, 1200px"
                alt={lightboxImg.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Picture Meta Details */}
            <div className="p-6 bg-charcoal-light border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-gold uppercase font-bold tracking-widest text-[10px] block mb-1">
                  {lightboxImg.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-light">
                  {lightboxImg.title}
                </h3>
              </div>
              <a
                href="https://wa.me/918811038268?text=Hi!%20I%20saw%20this%20beautiful%20portfolio%20treatment%20labeled%20as%20%22"
                className="px-5 py-3 bg-gold hover:bg-gold-dark text-white font-semibold text-[11px] tracking-widest uppercase rounded-sm transition-colors text-center w-full sm:w-auto"
              >
                Inquire About This Look
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
