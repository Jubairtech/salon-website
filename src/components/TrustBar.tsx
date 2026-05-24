import React from 'react';
import { Award, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';

export default function TrustBar() {
  const highlights = [
    {
      icon: <Award className="text-gold" size={20} />,
      title: "Award-Winning Salon",
      sub: "Renowned quality across multiple categories"
    },
    {
      icon: <Sparkles className="text-gold" size={20} />,
      title: "Premium Products",
      sub: "100% certified international brands only"
    },
    {
      icon: <ShieldCheck className="text-gold" size={20} />,
      title: "Certified Specialists",
      sub: "Intensively trained beauty & hair masters"
    },
    {
      icon: <HeartHandshake className="text-gold" size={20} />,
      title: "100% Hygienic",
      sub: "Surgical sanitization of high-touch materials"
    }
  ];

  return (
    <div className="bg-zinc-950 px-6 py-8 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {highlights.map((item, index) => (
          <div 
            key={index} 
            className="flex items-center gap-4 bg-zinc-900/50 border border-zinc-850 p-4 rounded-2xl hover:border-indigo-500/30 group transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              {item.icon}
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide uppercase">
                {item.title}
              </h4>
              <p className="text-[10px] sm:text-xs text-zinc-400 font-light mt-0.5">
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
