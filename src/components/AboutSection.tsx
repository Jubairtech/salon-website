import { CheckCircle2, Award, ShieldAlert, Heart } from 'lucide-react';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUtils';

export default function AboutSection() {
  const imageUrl = "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=85&auto=format&fit=crop&crop=top";
  const narrativeBenefits = [
    {
      icon: <Award className="text-gold" size={18} />,
      title: "Internationally Trained Stylists",
      desc: "Our board-certified style masterminds bring global fashion capital trends with tailored, humble hospitality."
    },
    {
      icon: <CheckCircle2 className="text-gold" size={18} />,
      title: "Premium Botanical Formulations",
      desc: "We prioritize dermatologist-tested botanical hair spas & mineral organic products that promote permanent skin wellness."
    },
    {
      icon: <Heart className="text-gold" size={18} />,
      title: "Sanctuary Made For You",
      desc: "Immerse yourself under soft ambient parameters, warm organic teas, and dedicated personalized care of the highest degree."
    }
  ];

  return (
    <section id="about" className="bg-cream py-20 px-6 scroll-mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Dynamic Image Canvas Frame */}
        <div className="lg:col-span-6 relative w-full max-w-md mx-auto lg:max-w-none">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-zinc-100 group border border-zinc-200">
            <img
              src={getOptimizedImageUrl(imageUrl, 800, 85)}
              srcSet={getImageSrcSet(imageUrl, [320, 480, 640, 800, 1024, 1200], 80)}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
              alt="Stylist working with client at Lumiere Studio"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent" />
          </div>

          {/* Luxury Badge element */}
          <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-indigo-650 to-indigo-800 px-6 py-5 rounded-2xl shadow-xl border border-indigo-500/30 z-20">
            <span className="font-serif text-3xl sm:text-4xl text-white font-light block leading-none">
              8+
            </span>
            <span className="text-[9px] sm:text-[10px] text-white/80 uppercase font-medium tracking-widest block mt-1.5">
              Years Luxury Experience
            </span>
          </div>

          {/* Decorative floating accent */}
          <div className="absolute -top-5 -left-5 w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center font-serif text-indigo-600 text-lg bg-white shadow-sm">
            ✦
          </div>
        </div>

        {/* Narrative columns */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            — Our Story —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight mb-6">
            Where Science & Art<br />
            Create Absolute <em className="italic text-gold-dark font-normal">Rejuvenation</em>
          </h2>
          <p className="font-sans text-stone-500 font-light text-sm sm:text-base leading-relaxed mb-8">
            We operate on one fundamental principle: you deserve to leave our studio glowing with inner and outer confidence. Every facial, hairstyle, and makeup session is engineered uniquely around your personalized architecture.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {narrativeBenefits.map((benefit, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-6 rounded-3xl bg-white border border-zinc-200 hover:border-indigo-500/25 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center flex-shrink-0 border border-zinc-100 text-gold-dark">
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900 tracking-wide">
                    {benefit.title}
                  </h4>
                  <p className="text-xs text-zinc-500 leading-relaxed font-light mt-1.5">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
