import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(targetId);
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

  return (
    <>
      <header
        id="header"
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-gold-light/20 py-3'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center font-serif text-lg text-white font-light tracking-widest shadow-inner group-hover:scale-105 transition-transform">
              L
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-xl tracking-widest font-normal uppercase transition-colors duration-300 ${
                isScrolled ? 'text-charcoal' : 'text-white'
              }`}>
                Lumière
              </span>
              <span className="text-[9px] tracking-widest font-semibold uppercase text-gold font-sans -mt-1">
                Beauty Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {['services', 'about', 'gallery', 'testimonials', 'faq', 'contact'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => handleLinkClick(e, section)}
                className={`text-xs tracking-[0.18em] uppercase font-medium hover:text-gold transition-colors duration-300 ${
                  isScrolled ? 'text-charcoal' : 'text-white/90'
                }`}
              >
                {section}
              </a>
            ))}
            <button
              onClick={onBookClick}
              className="px-5 py-2.5 bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white text-[11px] tracking-[0.2em] uppercase font-semibold rounded-sm transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/20"
            >
              Book Now
            </button>
          </nav>

          {/* Hamburger button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-md focus:outline-none"
          >
            {isOpen ? (
              <X className={isScrolled ? 'text-charcoal' : 'text-white'} size={24} />
            ) : (
              <Menu className={isScrolled ? 'text-charcoal' : 'text-white'} size={24} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Slide-down Dropdown Menu */}
      <div
        className={`fixed left-0 right-0 z-40 bg-cream/98 backdrop-blur-lg border-b border-cream-dark shadow-xl px-6 pt-24 pb-8 transition-all duration-300 lg:hidden ${
          isOpen ? 'top-0 translate-y-0 opacity-100 pointer-events-auto' : '-top-96 -translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4">
          {['services', 'about', 'gallery', 'testimonials', 'faq', 'contact'].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={(e) => handleLinkClick(e, section)}
              className="py-3 text-sm tracking-widest uppercase font-medium text-charcoal border-b border-cream-dark hover:text-gold transition-colors"
            >
              {section}
            </a>
          ))}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={() => {
                setIsOpen(false);
                onBookClick();
              }}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gold text-white font-semibold text-xs tracking-widest uppercase rounded-sm hover:bg-gold-dark transition-colors"
            >
              <Calendar size={14} /> Book Appointment
            </button>
            <a
              href="https://wa.me/918811038268"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#25D366] text-white font-semibold text-xs tracking-widest uppercase rounded-sm hover:bg-emerald-600 transition-colors"
            >
              <Phone size={14} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
