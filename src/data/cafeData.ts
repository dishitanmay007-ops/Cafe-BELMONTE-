import {GalleryPhoto, MenuCategory, MenuItem, Testimonial} from '../types/cafe';

export const BUSINESS_INFO = {
  name: 'Cafe Belmonte',
  category: 'Restaurant & Café',
  tagline: 'Where Every Bite Tells a Story.',
  addressLine: 'Block K, Kalkaji, New Delhi, Delhi 110019',
  fullAddress: 'Block K, Kalkaji, New Delhi, Delhi 110019, India',
  phoneDisplay: '078382 87624',
  phoneHref: 'tel:+917838287624',
  whatsappHref: 'https://wa.me/917838287624',
  instagramHandle: '@cafebelmonte.delhi',
  instagramUrl: 'https://www.instagram.com/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Block+K+Kalkaji+New+Delhi+Delhi+110019+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Block%20K,%20Kalkaji,%20New%20Delhi,%20Delhi%20110019,%20India&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_cafe_interior_1796487337594.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_dining_atmosphere_1796487336798.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Pizza & Pasta',
  'Burgers & Sandwiches',
  'Desserts',
  'Coffee & Beverages',
];

export const CATEGORY_IMAGES: Record<MenuCategory, {src: string; alt: string; caption: string}> = {
  Starters: {
    src: '/src/assets/images/food_artisan_spread_1796487337684.jpg',
    alt: 'Crispy golden starters and artisanal plates served on stoneware at Cafe Belmonte',
    caption: 'Small plates & starters prepared fresh to share',
  },
  'Main Course': {
    src: '/src/assets/images/about_dining_atmosphere_1796487336798.jpg',
    alt: 'Sunlit dining table with main course plates at Cafe Belmonte',
    caption: 'Comforting mains crafted for unhurried dining',
  },
  'Pizza & Pasta': {
    src: '/src/assets/images/food_artisan_spread_1796487337684.jpg',
    alt: 'Hand-stretched pizza and herbed pasta on cream stoneware plates',
    caption: 'Oven-baked crusts & freshly tossed pasta plates',
  },
  'Burgers & Sandwiches': {
    src: '/src/assets/images/burgers_sandwiches_gourmet_1796487339468.jpg',
    alt: 'Toasted brioche burger and sourdough sandwich on an oak board',
    caption: 'Warm toasted breads, brioche buns & house accompaniments',
  },
  Desserts: {
    src: '/src/assets/images/dessert_patisserie_1796487338020.jpg',
    alt: 'Artisanal chocolate tart and layered pastry served on ceramic plate',
    caption: 'Delicate patisserie & sweet finishes for every table',
  },
  'Coffee & Beverages': {
    src: '/src/assets/images/coffee_latte_art_1796487337823.jpg',
    alt: 'Cappuccino with rosetta latte art and iced pour-over coffee on walnut counter',
    caption: 'Freshly pulled espresso, cold brews & house coolers',
  },
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'starter-1',
    category: 'Starters',
    name: 'Sample Starter Selection I',
    description:
      'Editable starter entry — replace with your kitchen’s light bites, dips, or crispy appetizers and set your price.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'starter-2',
    category: 'Starters',
    name: 'Sample Starter Selection II',
    description:
      'Editable starter entry — ideal for warm sharing platters, seasonal soups, or baked small plates.',
    priceLabel: 'Price on request',
    dietary: 'Custom',
  },
  {
    id: 'starter-3',
    category: 'Starters',
    name: 'Sample Starter Selection III',
    description:
      'Editable starter entry — customize dish title, tasting notes, dietary label, and pricing anytime.',
    priceLabel: 'Price on request',
    dietary: 'Non-Veg',
  },
  {
    id: 'main-1',
    category: 'Main Course',
    name: 'Sample Main Course I',
    description:
      'Editable main course entry — add your hearty café bowls, grilled platters, or house curries.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'main-2',
    category: 'Main Course',
    name: 'Sample Main Course II',
    description:
      'Editable main course entry — describe slow-cooked sauces, sides, and seasonal accompaniments.',
    priceLabel: 'Price on request',
    dietary: 'Non-Veg',
  },
  {
    id: 'main-3',
    category: 'Main Course',
    name: 'Sample Main Course III',
    description:
      'Editable main course entry — tailor portion notes, chef pairing suggestions, and menu price.',
    priceLabel: 'Price on request',
    dietary: 'Custom',
  },
  {
    id: 'pizza-1',
    category: 'Pizza & Pasta',
    name: 'Sample Wood-Fired Pizza Entry',
    description:
      'Editable pizza entry — list crust style, fresh herbs, cheese selections, and toppings.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'pizza-2',
    category: 'Pizza & Pasta',
    name: 'Sample Hand-Tossed Pasta Entry',
    description:
      'Editable pasta entry — customize pasta shape, cream or tomato reduction, and garnish notes.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'pizza-3',
    category: 'Pizza & Pasta',
    name: 'Sample Baked Pasta / Pizza Special',
    description:
      'Editable Italian selection — update with seasonal offerings and house-made sauces.',
    priceLabel: 'Price on request',
    dietary: 'Custom',
  },
  {
    id: 'burger-1',
    category: 'Burgers & Sandwiches',
    name: 'Sample Artisanal Burger Entry',
    description:
      'Editable burger entry — specify bun style, house patty, melted cheese, and crisps.',
    priceLabel: 'Price on request',
    dietary: 'Custom',
  },
  {
    id: 'burger-2',
    category: 'Burgers & Sandwiches',
    name: 'Sample Toasted Sourdough Sandwich',
    description:
      'Editable sandwich entry — add roasted vegetables, herb spreads, or grilled fillings.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'burger-3',
    category: 'Burgers & Sandwiches',
    name: 'Sample Club / Panini Selection',
    description:
      'Editable café classic — customize bread, layers, dipping sauce, and portion price.',
    priceLabel: 'Price on request',
    dietary: 'Non-Veg',
  },
  {
    id: 'dessert-1',
    category: 'Desserts',
    name: 'Sample Patisserie Tart / Cake',
    description:
      'Editable dessert entry — replace with daily baked tarts, warm chocolate desserts, or cheesecakes.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'dessert-2',
    category: 'Desserts',
    name: 'Sample Layered Pastry Selection',
    description:
      'Editable pastry entry — describe cream fillings, toasted nuts, or seasonal fruit compotes.',
    priceLabel: 'Price on request',
    dietary: 'Veg',
  },
  {
    id: 'coffee-1',
    category: 'Coffee & Beverages',
    name: 'Sample Espresso / Cappuccino',
    description:
      'Editable coffee entry — customize roast notes, milk options, and cup sizes.',
    priceLabel: 'Price on request',
    dietary: 'Beverage',
  },
  {
    id: 'coffee-2',
    category: 'Coffee & Beverages',
    name: 'Sample Iced Pour-Over / Cold Brew',
    description:
      'Editable cold coffee entry — tailor brew method, flavour profile, and serving price.',
    priceLabel: 'Price on request',
    dietary: 'Beverage',
  },
  {
    id: 'coffee-3',
    category: 'Coffee & Beverages',
    name: 'Sample House Cooler / Tea',
    description:
      'Editable beverage entry — add botanical coolers, artisanal teas, or blended shakes.',
    priceLabel: 'Price on request',
    dietary: 'Beverage',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/hero_cafe_interior_1796487337594.jpg',
    alt: 'Warm golden pendant lights, cream walls, and travertine tables inside Cafe Belmonte',
    title: 'The Main Dining Room',
    category: 'Interiors',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/food_artisan_spread_1796487337684.jpg',
    alt: 'Artisanal pizza, herbed pasta, and golden starters arranged on cream stoneware',
    title: 'Fresh from the Kitchen',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/coffee_latte_art_1796487337823.jpg',
    alt: 'Velvety latte art in ceramic stoneware beside an iced pour-over coffee',
    title: 'Morning Pour & Espresso Bar',
    category: 'Coffee & Beverages',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/about_dining_atmosphere_1796487336798.jpg',
    alt: 'Sunlit arched windows and guests dining among indoor olive trees',
    title: 'Sunlit Afternoon Gatherings',
    category: 'Dining Atmosphere',
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/burgers_sandwiches_gourmet_1796487339468.jpg',
    alt: 'Gourmet brioche burger and toasted panini sandwich served on walnut board',
    title: 'Lunch & Brunch Plates',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    src: '/src/assets/images/dessert_patisserie_1796487338020.jpg',
    alt: 'Chocolate hazelnut tart and layered puff pastry with brass fork',
    title: 'Evening Patisserie Counter',
    category: 'Food',
    aspect: 'square',
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    guestName: 'Ananya Verma',
    visitContext: 'Weekend Brunch · Kalkaji',
    quote:
      'Editable guest testimonial — Warm sunlight, attentive hospitality, and a calm atmosphere in the heart of Kalkaji that makes every coffee catch-up feel unhurried.',
  },
  {
    id: 'test-2',
    guestName: 'Rohan Malhotra',
    visitContext: 'Evening Dinner · South Delhi',
    quote:
      'Editable guest testimonial — From the warm beige interiors to freshly plated pasta and espresso, Cafe Belmonte balances quiet elegance with genuine comfort.',
  },
  {
    id: 'test-3',
    guestName: 'Meera Nair',
    visitContext: 'Afternoon Coffee · Regular Guest',
    quote:
      'Editable guest testimonial — My favourite corner in Block K for relaxed conversations, consistently smooth cappuccinos, and thoughtful desserts.',
  },
];
