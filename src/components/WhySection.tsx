import { Sparkles, Trophy, ShieldAlert, HeartHandshake, Smile, DollarSign } from 'lucide-react';

export default function WhySection() {
  const promises = [
    {
      icon: <Trophy className="text-gold-light" size={26} />,
      title: "Royal Stylists",
      desc: "Internationally certified cosmetologists driven by pure artistic pride."
    },
    {
      icon: <HeartHandshake className="text-gold-light" size={26} />,
      title: "Sterile Sanctuary",
      desc: "Clinical-grade tool sterilizers with single-use eco disposables."
    },
    {
      icon: <Sparkles className="text-gold-light" size={26} />,
      title: "Prestige Botanical Brands",
      desc: "Elite international organic colors gentle on skin and hair shafts."
    },
    {
      icon: <Smile className="text-gold-light" size={26} />,
      title: "Tailored Consultations",
      desc: "Free shape-matching consultations before standard trimming."
    },
    {
      icon: <DollarSign className="text-gold-light" size={26} />,
      title: "Premium pricing value",
      desc: "True high-end luxury parameters that remain thoroughly justified."
    },
    {
      icon: <Sparkles className="text-gold-light" size={26} />,
      title: "Verified Glowing Clientele",
      desc: "Trusted by over 500+ multi-ethnic bridal and styling clients."
    }
  ];

  return (
    <section className="bg-charcoal text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            — The Lumière Promise —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-4">
            Elite Beauty Grooming <em className="italic text-gold-light font-normal">Without Comprise</em>
          </h2>
          <p className="font-sans text-stone-400 font-light text-xs sm:text-sm leading-relaxed">
            We reject cut corners. You walk in as you are, you leave feeling absolutely premium.
          </p>
        </div>

        {/* Promises Grid in modern Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {promises.map((prom, index) => {
            const isFeatured = index === 0;
            return (
              <div
                key={index}
                className={`${
                  isFeatured 
                    ? 'col-span-1 md:col-span-2 bg-gradient-to-br from-indigo-950 via-zinc-900 to-zinc-950 border-indigo-500/30' 
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                } border hover:bg-white/[0.04] p-8 rounded-3xl transition-all duration-300 relative overflow-hidden`}
              >
                {isFeatured && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                )}
                <div className="w-12 h-12 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-6">
                  {prom.icon}
                </div>
                <h3 className="font-serif text-xl text-white font-light mb-3">
                  {prom.title}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed font-light">
                  {prom.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Static Counters Row in Bento Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-white/10">
          {[
            { value: "500+", label: "Happy Clients" },
            { value: "8+ Years", label: "Quality Experience" },
            { value: "4.9 ★", label: "Average Rating" },
            { value: "12+", label: "Signature Treatments" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl text-center hover:bg-white/[0.03] transition-colors">
              <span className="font-serif text-3xl sm:text-4xl font-light text-gold leading-none block">
                {stat.value}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-stone-500 uppercase font-semibold mt-2.5 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
