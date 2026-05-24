import { Phone, MapPin, MessageSquare, Instagram, Facebook, Youtube, Compass, Clock } from 'lucide-react';

export default function ContactSection() {
  // Highlight today's hours dynamically based on current day of the week
  const todayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday, etc.

  const workingHours = [
    { day: "Monday — Friday", hours: "9:00 AM — 8:00 PM", dayIndices: [1, 2, 3, 4, 5] },
    { day: "Saturday", hours: "9:00 AM — 8:00 PM", dayIndices: [6] },
    { day: "Sunday", hours: "10:00 AM — 6:00 PM", dayIndices: [0] },
    { day: "Public Holidays", hours: "Open (Prior verification requested)", dayIndices: [] }
  ];

  return (
    <section id="contact" className="bg-cream py-20 px-6 scroll-mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            — Connect with Us —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight">
            Visit Our <em className="italic text-gold-dark font-normal">Luxury Studio</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Card list */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Clickable phone block */}
            <a
              href="tel:8811038268"
              className="flex items-start gap-5 p-6 bg-white rounded-3xl border border-zinc-200 hover:border-indigo-500/20 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-105 flex items-center justify-center text-indigo-600 flex-shrink-0 border border-zinc-200">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-[10px] tracking-widest font-semibold uppercase text-zinc-400 block mb-0.5">
                  Phone Booking Desk
                </span>
                <span className="font-sans font-semibold text-zinc-900 text-base sm:text-lg group-hover:text-indigo-600 transition-colors block">
                  +91-8811038268
                </span>
                <span className="text-[10px] text-zinc-500 font-light mt-0.5 block">
                  Direct call for custom event reservations and bridal inquiries.
                </span>
              </div>
            </a>

            {/* Clickable WhatsApp prompt */}
            <a
              href="https://wa.me/918811038268"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 p-6 bg-white rounded-3xl border border-zinc-200 hover:border-emerald-500/30 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0 border border-emerald-100">
                <MessageSquare size={20} />
              </div>
              <div>
                <span className="text-[10px] tracking-widest font-semibold uppercase text-zinc-400 block mb-0.5">
                  Instant Chat Desk
                </span>
                <span className="font-sans font-semibold text-zinc-900 text-base sm:text-lg group-hover:text-emerald-600 transition-colors block">
                  Chat Privately on WhatsApp
                </span>
                <span className="text-[10px] text-zinc-500 font-light mt-0.5 block">
                  Click to launch WhatsApp instantly. Free slot consultation.
                </span>
              </div>
            </a>

            {/* Location details */}
            <div className="flex items-start gap-5 p-6 bg-white rounded-3xl border border-zinc-200">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-white flex-shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-[10px] tracking-widest font-semibold uppercase text-zinc-400 block mb-0.5">
                  Studio Location Address
                </span>
                <span className="font-sans font-semibold text-zinc-900 text-sm sm:text-base block">
                  Lumière Beauty Studio, Premium Luxury Space, Your City, State
                </span>
                <span className="text-[10px] text-zinc-500 font-light mt-0.5 block">
                  Ample free parking available directly in front of the lobby entrance.
                </span>
              </div>
            </div>

            {/* Opening Hours list with highlights */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-505/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 text-indigo-400 border-b border-zinc-800 pb-3 mb-4">
                <Clock size={16} />
                <h4 className="text-xs sm:text-sm tracking-widest uppercase font-semibold font-serif">
                  Working Hours Agenda
                </h4>
              </div>
              <div className="space-y-2">
                {workingHours.map((row, idx) => {
                  const isToday = row.dayIndices.includes(todayIndex);
                  return (
                    <div
                      key={idx}
                      className={`flex justify-between py-2.5 text-xs border-b border-zinc-900 last:border-b-0 px-2 rounded-xl transition-all duration-300 ${
                        isToday
                          ? 'bg-indigo-600/10 text-indigo-400 border-l-2 border-l-indigo-500 font-semibold'
                          : 'text-zinc-350'
                      }`}
                    >
                      <span>{row.day}</span>
                      <div className="flex items-center gap-1.5">
                        <span>{row.hours}</span>
                        {isToday && (
                          <span className="text-[8px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
                            Active Today ✓
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Channels inside contact hours block */}
              <div className="mt-6 pt-5 border-t border-zinc-900 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 tracking-wider uppercase font-semibold">
                  Follow Our Social feeds:
                </span>
                <div className="flex gap-2">
                  <a
                    href="#"
                    aria-label="Instagram Link"
                    className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-indigo-500 hover:text-indigo-400 flex items-center justify-center transition-colors text-white"
                  >
                    <Instagram size={14} />
                  </a>
                  <a
                    href="#"
                    aria-label="Facebook Link"
                    className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-indigo-500 hover:text-indigo-400 flex items-center justify-center transition-colors text-white"
                  >
                    <Facebook size={14} />
                  </a>
                  <a
                    href="#"
                    aria-label="Youtube Link"
                    className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-indigo-500 hover:text-indigo-400 flex items-center justify-center transition-colors text-white"
                  >
                    <Youtube size={14} />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive simulated maps placeholder */}
          <div className="lg:col-span-6 h-full min-h-[300px] lg:min-h-[460px] self-stretch">
            <div className="w-full h-full bg-white min-h-[320px] rounded-3xl flex flex-col items-center justify-center border border-zinc-200 p-8 text-center shadow-sm relative justify-self-stretch self-stretch overflow-hidden">
              {/* Background elegant abstract details represent map lines */}
              <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#4f46e5_1.5px,transparent_1.5px)] [background-size:24px_24px] rounded-3xl pointer-events-none" />
              <div className="absolute top-10 right-10 w-20 h-20 border-2 border-indigo-500/10 rounded-full animate-ping pointer-events-none" />

              <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 shadow-sm border border-indigo-100 relative z-10">
                <Compass className="animate-spin-slow" size={30} />
              </div>
              
              <h3 className="font-serif text-2xl text-zinc-900 font-light relative z-10 mb-2">
                Google Maps Directions
              </h3>
              
              <p className="font-sans text-zinc-500 font-light text-xs max-w-sm mx-auto mb-6 relative z-10 leading-relaxed">
                Click directions below to automatically launch Google Maps navigation on your smartphone or browser directly to Lumière space.
              </p>

              <a
                href={`https://wa.me/918811038268?text=${encodeURIComponent("Please share the precise Lumière Beauty Studio Google location link with me.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-zinc-900 hover:bg-zinc-850 text-white font-semibold text-xs tracking-widest uppercase rounded-full shadow-md transition-all relative z-10 border border-zinc-850"
              >
                <Compass size={14} /> Get Directions Map
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
