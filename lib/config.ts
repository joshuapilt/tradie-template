import rawConfig from '../tradie.config.json';

export interface Service {
  name: string;
  description: string;
  icon: string;
}

export interface Hours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Testimonial {
  name: string;
  suburb: string;
  text: string;
  rating: number;
}

export interface TradeConfig {
  name: string;
  slug: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  tradeType: string;
  services: Service[];
  hours: Hours;
  bio: string;
  faq: FAQ[];
  testimonials: Testimonial[];
  yearsInBusiness: number;
  licenseNumber: string;
  domain: string;
  formspreeId: string;
  metaTitle: string;
  metaDescription: string;
}

const config = rawConfig as TradeConfig;

export const TRADE_COLORS: Record<string, { primary: string; dark: string; light: string }> = {
  plumber:     { primary: '#1D4ED8', dark: '#1e3a8a', light: '#dbeafe' },
  electrician: { primary: '#D97706', dark: '#92400e', light: '#fef3c7' },
  carpenter:   { primary: '#92400E', dark: '#78350f', light: '#fef3c7' },
  painter:     { primary: '#7C3AED', dark: '#5b21b6', light: '#ede9fe' },
  roofer:      { primary: '#475569', dark: '#1e293b', light: '#f1f5f9' },
  landscaper:  { primary: '#15803D', dark: '#14532d', light: '#dcfce7' },
  tiler:       { primary: '#0F766E', dark: '#134e4a', light: '#ccfbf1' },
  concreter:   { primary: '#4B5563', dark: '#1f2937', light: '#f3f4f6' },
  builder:     { primary: '#C2410C', dark: '#9a3412', light: '#ffedd5' },
  handyman:    { primary: '#4338CA', dark: '#3730a3', light: '#e0e7ff' },
  other:       { primary: '#1D4ED8', dark: '#1e3a8a', light: '#dbeafe' },
};

export const TRADE_LABELS: Record<string, string> = {
  plumber: 'Plumber',
  electrician: 'Electrician',
  carpenter: 'Carpenter',
  painter: 'Painter',
  roofer: 'Roofer',
  landscaper: 'Landscaper',
  tiler: 'Tiler',
  concreter: 'Concreter',
  builder: 'Builder',
  handyman: 'Handyman',
  other: 'Tradesperson',
};

export default config;
