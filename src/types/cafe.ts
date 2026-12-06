export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Pizza & Pasta'
  | 'Burgers & Sandwiches'
  | 'Desserts'
  | 'Coffee & Beverages';

export type DietaryOption = 'Veg' | 'Non-Veg' | 'Vegan' | 'Beverage' | 'Custom';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  priceLabel: string;
  dietary: DietaryOption;
}

export type GalleryCategory =
  | 'All'
  | 'Interiors'
  | 'Food'
  | 'Coffee & Beverages'
  | 'Dining Atmosphere';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'wide' | 'square' | 'tall';
}

export interface Testimonial {
  id: string;
  guestName: string;
  visitContext: string;
  quote: string;
}

export interface ReservationEnquiry {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
}

export interface ContactMessage {
  name: string;
  contactInfo: string;
  subject: string;
  message: string;
}
