import { Service, Testimonial, FAQItem, GalleryItem } from './types';

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1600&q=90&auto=format&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&q=90&auto=format&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=90&auto=format&fit=crop&crop=center",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=1600&q=90&auto=format&fit=crop&crop=center"
];

export const SERVICES: Service[] = [
  {
    id: "hair-styling",
    title: "Hair Styling & Sculpture",
    description: "Premium cuts, elegant blowouts, and intricate updos sculpted precisely to highlight your facial features and unique personality.",
    icon: "💇‍♀️",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&auto=format&fit=crop",
    tag: "Signature",
    price: "₹1,200+"
  },
  {
    id: "hair-coloring",
    title: "Artistic Hair Coloring",
    description: "Multi-dimensional balayage, brilliant highlights, precise root touch-ups, and custom tones using high-shine, non-damaging premium formulas.",
    icon: "🎨",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80&auto=format&fit=crop",
    tag: "Best Value",
    price: "₹3,500+"
  },
  {
    id: "facial-treatment",
    title: "Luxury Facials & Radiance",
    description: "Advanced deep cleansing, cellular hydration therapy, and organic gold glow treatments customized by our skin experts for absolute brightness.",
    icon: "✨",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop",
    tag: "Highly Rated",
    price: "₹2,200+"
  },
  {
    id: "bridal-makeup",
    title: "Royal Bridal Makeup",
    description: "Flawless, high-definition, long-wear bridal makeovers, designed for photography and customized meticulously for your special day.",
    icon: "💍",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80&auto=format&fit=crop",
    tag: "Exclusive",
    price: "₹15,000+"
  },
  {
    id: "hair-spa",
    title: "Micro-Mist Herbal Hair Spa",
    description: "Rejuvenating deep-conditioning procedures that target damaged, dry, or frizzy hair using steam-infusions of vital herbal micro-nutrients.",
    icon: "🌿",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1607008829749-c0f284a49fc4?w=600&q=80&auto=format&fit=crop",
    price: "₹1,800+"
  },
  {
    id: "beauty",
    title: "Bespoke Beauty Care",
    description: "Precision waxing, custom thread arching, and lash lift treatments done under perfect sanitary regulations in ultimate privacy.",
    icon: "💄",
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&auto=format&fit=crop",
    price: "₹800+"
  },
  {
    id: "skin-care",
    title: "Advanced Skin Therapies",
    description: "Dermatox whitening, express peeling, and collagen sheet masks targeting uneven texture, fine lines, or environmental pollution.",
    icon: "🌸",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&auto=format&fit=crop",
    price: "₹2,500+"
  },
  {
    id: "nails-manicure",
    title: "Couture Nails & Manicure",
    description: "Gel extensions, customized statement nail art, and warm luxury paraffin therapy to pamper your hands and nails with perfect precision.",
    icon: "💅",
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=600&q=80&auto=format&fit=crop",
    price: "₹1,500+"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Luxury Hair Sculpture",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: "gal-2",
    title: "Traditional Bridal Glow",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: "gal-3",
    title: "Hydration Radiance Therapy",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: "gal-4",
    title: "Rich Warm Caramel Balayage",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: "gal-5",
    title: "Advanced Skin Glow Treatment",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: "gal-6",
    title: "Elite Manicure Artistry",
    category: "Grooming",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Priya Sharma",
    text: "I came in with damaged, frizzy hair and walked out feeling like a completely different person. The herbal hair spa was absolutely magical!",
    rating: 5,
    service: "Herbal Hair Spa",
    avatarInitial: "P",
    avatarBg: "from-amber-200 to-amber-400",
    verified: true
  },
  {
    id: "testi-2",
    name: "Ananya Das",
    text: "My bridal makeup was beyond perfect. I cried happy tears when I saw myself in the mirror. Every single guest complimented how natural and radiant I looked!",
    rating: 5,
    service: "Royal Bridal Package",
    avatarInitial: "A",
    avatarBg: "from-rose-200 to-rose-400",
    verified: true
  },
  {
    id: "testi-3",
    name: "Rina Bora",
    text: "The facial here is on another level. My skin has never looked this plump and radiant. The boutique ambiance was extremely peaceful — a true luxury treat!",
    rating: 5,
    service: "Luxury Facial",
    avatarInitial: "R",
    avatarBg: "from-teal-100 to-teal-300",
    verified: true
  },
  {
    id: "testi-4",
    name: "Monika Kalita",
    text: "The caramellic balayage they blended on my dark hair is stunning. It is so natural and healthy-looking. Highly recommend the certified colorists here!",
    rating: 5,
    service: "Artistic Coloring",
    avatarInitial: "M",
    avatarBg: "from-amber-100 to-amber-300",
    verified: true
  },
  {
    id: "testi-5",
    name: "Sunita Gogoi",
    text: "Lumière is hands down the best salon in town. The team actually listens to what you want and treats you like royalty. My hair looks gorgeous!",
    rating: 5,
    service: "Hair Sculpting",
    avatarInitial: "S",
    avatarBg: "from-indigo-100 to-indigo-300",
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I book an appointment?",
    answer: "You can book instantly using our booking form above, or click to chat with us over WhatsApp at +91 8811038268. We confirm appointments within minutes!"
  },
  {
    id: "faq-2",
    question: "Do you accept walk-ins?",
    answer: "While we prioritize scheduled appointments to ensure personalized, unhurried care, we warmheartedly accommodate walk-ins subject to stylist availability."
  },
  {
    id: "faq-3",
    question: "What products and brands do you use?",
    answer: "We use only elite, professional dermatologist-tested hair care and cosmetic brands. Every single formula is chosen for safety, purity, and magnificent longevity."
  },
  {
    id: "faq-4",
    question: "Do you offer premium bridal trial sessions?",
    answer: "Absolutely! We recommend scheduling a pre-bridal trial package 4 to 6 weeks before your big day to finalize hair patterns, makeup shades, and skin prep calendars."
  },
  {
    id: "faq-5",
    question: "What are your complete operating hours?",
    answer: "Lumière Beauty Studio is open 7 days a week: Monday to Saturday from 9:00 AM to 8:00 PM, and Sundays from 10:00 AM to 6:00 PM. Early hour bridal session bookings can be arranged specifically upon request."
  },
  {
    id: "faq-6",
    question: "Can I reschedule or cancel my slot easily?",
    answer: "Of course! Life happens. You can easily reschedule or cancel by messaging us directly on WhatsApp or calling us at least 4 hours ahead of your booked session."
  }
];
