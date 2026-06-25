export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  name: string;
  category: string;
}

export interface PricingItem {
  service: string;
  subtitle: string;
  price: string;
  badge?: string;
  isFree?: boolean;
}

export interface Review {
  text: string;
  author: string;
  location: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export type Language = "kz" | "ru";
