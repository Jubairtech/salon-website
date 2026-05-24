import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Check, Send, AlertTriangle } from 'lucide-react';

interface BookingFormProps {
  prefilledService: string;
  onClearPrefill: () => void;
}

export default function BookingForm({ prefilledService, onClearPrefill }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Focus and prefill when a service is selected elsewhere
  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
      // Wait for scroll to complete
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 600);
      onClearPrefill();
    }
  }, [prefilledService, onClearPrefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please provide your Phone / WhatsApp number.');
      return;
    }
    if (!service) {
      setErrorMessage('Please select a service.');
      return;
    }

    // Format Indian WhatsApp messaging template parameters
    const whatsappBase = "https://wa.me/918811038268";
    const greeting = "Hi Lumière Beauty Studio! 🌟";
    const nameSection = `👤 Client Name: ${name}`;
    const phoneSection = `📞 Phone/WhatsApp: ${phone}`;
    const serviceSection = `💆 Service: ${service}`;
    const dateSection = date ? `📅 Requested Date: ${date}` : '';
    const timeSection = time ? `⏰ Preferred Time: ${time}` : '';
    const footer = "Please confirm my booking slot. Thank you very much!";

    const messageParts = [
      greeting,
      '',
      nameSection,
      phoneSection,
      serviceSection,
      dateSection,
      timeSection,
      '',
      footer
    ].filter(v => v !== null && v !== undefined).join('\n');

    const encodedMessage = encodeURIComponent(messageParts);
    const finalUrl = `${whatsappBase}?text=${encodedMessage}`;

    // Mark as submitted to show a beautiful client success banner
    setIsSubmitted(true);

    // Open WhatsApp
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setService('');
    setDate('');
    setTime('');
    setIsSubmitted(false);
  };

  return (
    <section id="booking" className="scroll-mt-12 bg-gradient-to-br from-charcoal to-charcoal-light text-white py-20 px-6 relative overflow-hidden">
      {/* Subtle radial gold accent lights */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-nude/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Descriptive column */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            — Instant Booking —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-6">
            Reserve Your Pure <em className="italic text-gold-light font-normal font-serif">Luxury Session</em>
          </h2>
          <p className="font-sans text-stone-300 font-light text-xs sm:text-sm leading-relaxed mb-8">
            Complete our swift boutique booking wizard below. We will pre-verify your custom time slot and dispatch an instant confirmation over your WhatsApp messenger.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs mt-1">✦</div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">Instant WhatsApp Confirmation</h4>
                <p className="text-[10px] sm:text-xs text-stone-400 font-light mt-0.5">Response times ordinarily range under 5-10 minutes.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs mt-1">✦</div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">Select Preferred Expert Stylists</h4>
                <p className="text-[10px] sm:text-xs text-stone-400 font-light mt-0.5">Complimentary physical beauty assessment in rooms.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs mt-1">✦</div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-white">Flexible Modification Calendars</h4>
                <p className="text-[10px] sm:text-xs text-stone-400 font-light mt-0.5">Quickly reschedule or cancel via WhatsApp at zero penalty.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic form wrapper */}
        <div className="lg:col-span-6 bg-zinc-900/60 backdrop-blur-md rounded-3xl border border-zinc-800 p-6 sm:p-8 shadow-2xl relative">
          {isSubmitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                <Check size={32} />
              </div>
              <h3 className="font-serif text-2xl text-white font-normal mb-2">
                Booking Dispatch Initiated!
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-sm mx-auto leading-relaxed mb-6">
                We have redirected you to WhatsApp to securely dispatch your booked parameter details. Tap below to launch WhatsApp manually if redirection halted.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-widest uppercase rounded-full flex items-center justify-center gap-2"
                >
                  <Send size={14} /> Send WhatsApp Message
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-3.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-xs tracking-widest uppercase rounded-full"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-4">
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal">
                  Select Custom Slot
                </h3>
                <p className="text-[10px] sm:text-xs text-indigo-400 uppercase tracking-widest font-semibold mt-1">
                  ✦ Free assessment included
                </p>
              </div>

              {/* Error handle banner */}
              {errorMessage && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-350 rounded-2xl flex items-center gap-2 text-xs">
                  <AlertTriangle size={14} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Client Name Input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase font-semibold text-indigo-400">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  ref={nameInputRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-zinc-950/60 border border-zinc-800 rounded-2xl py-3 px-4 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/60"
                  required
                />
              </div>

              {/* Client WhatsApp Phone */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase font-semibold text-indigo-400">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-zinc-950/60 border border-zinc-800 rounded-2xl py-3 px-4 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/60"
                  required
                />
              </div>

              {/* Service selection */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase font-semibold text-indigo-400">
                  Select Treatment *
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-3 px-4 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/60"
                  required
                >
                  <option value="" className="text-zinc-500">Choose a treatment...</option>
                  <option value="Hair Styling & Sculpture">Hair Styling & Sculpture</option>
                  <option value="Artistic Hair Coloring">Artistic Hair Coloring</option>
                  <option value="Luxury Facials & Radiance">Luxury Facials & Radiance</option>
                  <option value="Royal Bridal Makeup">Royal Bridal Makeup</option>
                  <option value="Micro-Mist Herbal Hair Spa">Micro-Mist Herbal Hair Spa</option>
                  <option value="Bespoke Beauty Care">Bespoke Beauty Care</option>
                  <option value="Advanced Skin Therapies">Advanced Skin Therapies</option>
                  <option value="Couture Nails & Manicure">Couture Nails & Manicure</option>
                </select>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase font-semibold text-indigo-400">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-zinc-950/60 border border-zinc-800 rounded-2xl py-3 px-4 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/60 [color-scheme:dark]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase font-semibold text-indigo-400">
                    Preferred Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-3 px-4 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/60"
                  >
                    <option value="" className="text-zinc-505">Choose custom hour</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                    <option value="6:00 PM">6:00 PM</option>
                    <option value="7:00 PM">7:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Confirm submit triggers */}
              <div className="pt-4 flex flex-col gap-2.5">
                <button
                  type="submit"
                  className="w-full font-serif font-light text-sm sm:text-base cursor-pointer tracking-widest text-center uppercase text-white py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-550 hover:to-indigo-750 rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                >
                  ✦ Confirm Appointment
                </button>
                
                <a
                  href={`https://wa.me/918811038268?text=${encodeURIComponent("Hi! I'd love to request an appointment at Lumière Beauty Studio. Please coordinate open time slots.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3.5 bg-transparent border border-zinc-800 hover:border-emerald-500 hover:text-emerald-400 text-white font-semibold text-xs tracking-widest uppercase rounded-full transition-all flex items-center justify-center gap-2"
                >
                  Book Directly on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
