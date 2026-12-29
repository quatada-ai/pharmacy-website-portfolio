export type Category =
  | 'Personal Care'
  | 'Wellness'
  | 'First Aid'
  | 'Baby Care'
  | 'Healthcare Essentials';

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  popular?: boolean;
}

export const CATEGORIES: Array<Category | 'All Products'> = [
  'All Products',
  'Personal Care',
  'Wellness',
  'First Aid',
  'Baby Care',
  'Healthcare Essentials',
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Gentle Face Cleanser',
    category: 'Personal Care',
    price: 349,
    image:
      'https://images.pexels.com/photos/4841273/pexels-photo-4841273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A mild everyday cleanser for all skin types.',
    popular: true,
  },
  {
    id: 2,
    name: 'Hydrating Face Cream',
    category: 'Personal Care',
    price: 529,
    image:
      'https://images.pexels.com/photos/36339062/pexels-photo-36339062.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Lightweight moisturiser with a soft, non-greasy finish.',
    popular: true,
  },
  {
    id: 3,
    name: 'Rose Face Mist Toner',
    category: 'Personal Care',
    price: 279,
    image:
      'https://images.pexels.com/photos/33538398/pexels-photo-33538398.png?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A refreshing mist to perk up tired skin.',
  },
  {
    id: 4,
    name: 'Glow Boosting Serum',
    category: 'Personal Care',
    price: 649,
    image:
      'https://images.pexels.com/photos/29060236/pexels-photo-29060236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A gentle daily serum for a bright, even look.',
  },
  {
    id: 5,
    name: 'Multivitamin Capsules (60)',
    category: 'Wellness',
    price: 449,
    image:
      'https://images.pexels.com/photos/13779107/pexels-photo-13779107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A everyday multivitamin supplement. Use as directed on the label.',
    popular: true,
  },
  {
    id: 6,
    name: 'Vitamin C Chewable Tablets',
    category: 'Wellness',
    price: 299,
    image:
      'https://images.pexels.com/photos/14027302/pexels-photo-14027302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Citrus-flavoured chewable tablets for daily routines.',
  },
  {
    id: 7,
    name: 'Omega-3 Softgel Capsules',
    category: 'Wellness',
    price: 599,
    image:
      'https://images.pexels.com/photos/13787562/pexels-photo-13787562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Golden softgel capsules as part of a balanced diet.',
  },
  {
    id: 8,
    name: 'Everyday First Aid Kit',
    category: 'First Aid',
    price: 749,
    image:
      'https://images.pexels.com/photos/6608038/pexels-photo-6608038.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Bandages, gauze and antiseptic wipes in a compact case.',
    popular: true,
  },
  {
    id: 9,
    name: 'Digital Thermometer',
    category: 'First Aid',
    price: 259,
    image:
      'https://images.pexels.com/photos/6320167/pexels-photo-6320167.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Quick-read digital thermometer with a clear display.',
  },
  {
    id: 10,
    name: 'Baby Lotion, 200 ml',
    category: 'Baby Care',
    price: 389,
    image:
      'https://images.pexels.com/photos/17596985/pexels-photo-17596985.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A fragrance-free lotion for delicate skin.',
    popular: true,
  },
  {
    id: 11,
    name: 'Anti-Skid Baby Feeding Bottle',
    category: 'Baby Care',
    price: 459,
    image:
      'https://images.pexels.com/photos/20387764/pexels-photo-20387764.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'BPA-free bottle with an easy-grip shape.',
  },
  {
    id: 12,
    name: 'Blood Pressure Monitor',
    category: 'Healthcare Essentials',
    price: 2299,
    image:
      'https://images.pexels.com/photos/19601385/pexels-photo-19601385.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Automatic upper-arm monitor with memory storage.',
    popular: true,
  },
  {
    id: 13,
    name: 'Pulse Oximeter',
    category: 'Healthcare Essentials',
    price: 899,
    image:
      'https://images.pexels.com/photos/9951389/pexels-photo-9951389.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Fingertip oximeter with a bright, easy-read screen.',
  },
  {
    id: 14,
    name: 'Hot Water Bag',
    category: 'Healthcare Essentials',
    price: 349,
    image:
      'https://images.pexels.com/photos/27561830/pexels-photo-27561830.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Classic comfort companion with a snug fabric cover.',
  },
];

export function formatPriceINR(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}
