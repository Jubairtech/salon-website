import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import WhySection from './components/WhySection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import BookingForm from './components/BookingForm';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import { getOptimizedImageUrl, getImageSrcSet } from './utils/imageUtils';

export default function App() {
  const [prefilledService, setPrefilledService] = useState('');

  // Handle direct scroll logic
  const handleScrollToBooking = () => {
    const target = document.getElementById('booking');
    if (target) {
      const headerOffset = 72;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Pre-fill selection inside services section
  const handleSelectService = (serviceName: string) => {
    setPrefilledService(serviceName);
    handleScrollToBooking();
  };

  return (
    <div className="relative min-h-screen bg-cream selection:bg-gold selection:text-white pb-16 lg:pb-0 font-sans">
      
      {/* Header with scroll triggers */}
      <Header onBookClick={handleScrollToBooking} />

      {/* Main Sections */}
      <main>
        
        {/* Slideshow Hero */}
        <Hero onBookClick={handleScrollToBooking} />

        {/* Brand reassurance bar */}
        <TrustBar />

        {/* Categorized and filtered Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Story details */}
        <AboutSection />

        {/* Key differentiator features */}
        <WhySection />

        {/* Step-in Fullscreen banner */}
        <div className="relative min-h-[360px] flex items-center justify-center overflow-hidden py-16 px-6">
          <div className="absolute inset-0 z-0 bg-stone-900">
            <img
              src={getOptimizedImageUrl("https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&q=80&auto=format&fit=crop&crop=center", 1600, 80)}
              srcSet={getImageSrcSet("https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&q=80&auto=format&fit=crop&crop=center", [480, 768, 1024, 1280, 1600, 1920], 75)}
              sizes="100vw"
              alt="Lumière Beauty experience background"
              className="w-full h-full object-cover object-center filter opacity-40 brightness-75 hover:scale-103 transition-transform duration-[8s]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Subtle warm overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/90 via-charcoal-light/75 to-gold-dark/45 z-10" />

          <div className="relative max-w-2xl mx-auto text-center text-white z-20">
            <span className="inline-block text-[10px] tracking-[0.25em] text-gold-light uppercase font-semibold mb-3">
              ✦ The Lumière Experience ✦
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-4">
              Step Into a World of<br />
              <em className="italic text-gold-light font-normal font-serif">Pure Luxury & Calm</em>
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed max-w-md mx-auto mb-8">
              A private metropolitan sanctuary where every design highlight is engineered for your physical comfort — walk in as you are, walk out glowing with joy.
            </p>
            <button
              onClick={handleScrollToBooking}
              className="px-6 py-3.5 bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white font-semibold text-xs tracking-widest uppercase rounded-sm shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Reserve Your Moment
            </button>
          </div>
        </div>

        {/* Gallery / Portfolio section with Fullscreen Lightbox expander */}
        <GallerySection />

        {/* Testimonial slider */}
        <TestimonialsSection />

        {/* Instant Booking Wizard */}
        <BookingForm
          prefilledService={prefilledService}
          onClearPrefill={() => setPrefilledService('')}
        />

        {/* Collapsible FAQ list */}
        <FAQSection />

        {/* Interactive contact card lists */}
        <ContactSection />

      </main>

      {/* Extended Footer */}
      <Footer onBookClick={handleScrollToBooking} />

      {/* Floating Call Desk Triggers on Large Screens */}
      <a
        href="https://wa.me/918811038268"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct Live WhatsApp"
        className="hidden lg:flex fixed bottom-24 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full items-center justify-center shadow-xl hover:scale-108 active:scale-95 transition-transform z-40 group hover:shadow-emerald-500/20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="absolute right-16 bg-emerald-500 text-white font-sans text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded shadow-lg scale-0 group-hover:scale-100 origin-right transition-transform">
          Chat Live
        </span>
      </a>

      <a
        href="tel:8811038268"
        aria-label="Direct Phone Box"
        className="hidden lg:flex fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-gold to-gold-dark text-white rounded-full items-center justify-center shadow-xl hover:scale-108 active:scale-95 transition-transform z-40 group hover:shadow-gold/20"
      >
        <span className="text-xl">📞</span>
        <span className="absolute right-16 bg-gold-dark text-white font-sans text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded shadow-lg scale-0 group-hover:scale-100 origin-right transition-transform">
          Call Studio
        </span>
      </a>

      {/* Responsive mobile stuck bar (Only active on window width <= 768px, hidden on desktop natively) */}
      <MobileBottomBar onBookClick={handleScrollToBooking} />

    </div>
  );
}
