export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  image: string;
  tag?: string;
  price?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  service: string;
  avatarInitial: string;
  avatarBg: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}
