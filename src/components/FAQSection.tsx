import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="bg-white py-20 px-6 scroll-mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase mb-3">
            — Got Questions? —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal leading-tight mb-4">
            Frequently Asked <em className="italic text-gold-dark font-normal">Questions</em>
          </h2>
          <p className="font-sans text-stone-500 font-light text-xs sm:text-sm leading-relaxed">
            Everything you need to know before stepping into our luxury rooms. Let us reassure you.
          </p>
        </div>

        {/* Accordion Layout as beautiful Bento cells */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`border rounded-3xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-indigo-500/30 bg-indigo-50/20 shadow-md' : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full text-left py-5 px-6 flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                >
                  <h3 className={`font-sans font-medium text-xs sm:text-sm tracking-wide transition-colors ${
                    isOpen ? 'text-indigo-900 font-semibold' : 'text-zinc-800'
                  }`}>
                    {item.question}
                  </h3>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-45 bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
                  }`}>
                    <Plus size={15} />
                  </div>
                </button>
 
                {/* Smoother collapsible content */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-40 border-t border-zinc-100' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-[11px] sm:text-xs text-zinc-650 leading-relaxed font-light">
                    {item.answer}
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
