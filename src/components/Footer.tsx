import { Facebook, Instagram, Youtube, Mail, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [newsSubmitted, setNewsSubmitted] = useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setNewsSubmitted(true);
      setEmail('');
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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
    <footer className="bg-charcoal text-white/70 py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
        
        {/* Bio column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center font-serif text-lg text-white font-light tracking-widest uppercase">
              L
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-widest font-normal uppercase text-white">
                Lumière
              </span>
              <span className="text-[9px] tracking-widest font-semibold uppercase text-gold font-sans -mt-1">
                Beauty Studio
              </span>
            </div>
          </a>

          <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
            Premium award-winning salon committing the highest grade of certified hair styling, skin therapies, biological facials, and royal bridal makeup packages.
          </p>

          {/* Newsletter Input */}
          <div className="space-y-2">
            <h5 className="text-[10px] tracking-widest font-semibold text-gold uppercase">
              Subscribe to Beauty Insights
            </h5>
            {newsSubmitted ? (
              <p className="text-xs text-emerald-400 font-light">
                Thank you! You have subscribed safely to monthly newsletters.
              </p>
            ) : (
              <form onSubmit={handleNewsSubmit} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email..."
                  className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-gold focus:bg-white/8 w-full"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold hover:bg-gold-dark text-white rounded text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quick links & treatments */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-6">
          {/* Column A */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-wider text-white uppercase border-b border-white/5 pb-2">
              Menu Links
            </h4>
            <ul className="space-y-2.5">
              {['Home', 'Services', 'About', 'Gallery', 'Testimonials', 'FAQ'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => handleLinkClick(e, link.toLowerCase() === 'home' ? 'home' : link.toLowerCase())}
                    className="text-xs hover:text-gold transition-colors flex items-center gap-1 font-light"
                  >
                    <ChevronRight size={12} className="text-gold/55" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column B */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-wider text-white uppercase border-b border-white/5 pb-2">
              Treatments
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li>Balayage & Hair Cuts</li>
              <li>Radiance Facials</li>
              <li>Indian Bridal Makeup</li>
              <li>Micro-Mist Spa</li>
              <li>Organic Beauty Wraps</li>
              <li>Couture Nail Arts</li>
            </ul>
          </div>
        </div>

        {/* Contact info column */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-[11px] font-semibold tracking-wider text-white uppercase border-b border-white/5 pb-2">
            Reach Out
          </h4>
          <div className="space-y-3.5 text-xs font-light text-stone-300">
            <p className="flex items-center gap-2">
              <span className="text-gold">📞</span>
              <a href="tel:8811038268" className="hover:text-gold">
                +91 8811038268
              </a>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-gold">💬</span>
              <a href="https://wa.me/918811038268" className="hover:text-gold">
                WhatsApp Chat
              </a>
            </p>
            <p className="flex items-center gap-2 leading-relaxed text-stone-400">
              <span className="text-gold">📍</span>
              Lumière Beauty Studio, Your City, State
            </p>
          </div>
        </div>

      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-stone-500">
        <p>© 2026 Lumière Beauty Studio. All rights reserved.</p>
        <p>
          Designed with ✦ by{' '}
          <a
            href="https://wa.me/918811038268"
            target="_blank"
            className="text-gold hover:underline"
          >
            SwiftBiz AI
          </a>
        </p>
        <p className="hidden md:block">Best Luxury Salon · Hair · Bridal · Skin care</p>
      </div>
    </footer>
  );
}
