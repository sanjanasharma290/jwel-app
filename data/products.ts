export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  material: string;
  weight?: string;
  quantity?: number;
}

export const categories = [
  { id: '1', name: 'Gold', icon: '💛', color: '#DDD6FE' },
  { id: '2', name: 'Silver', icon: '🤍', color: '#C4B5FD' },
  { id: '3', name: 'Diamond', icon: '💎', color: '#A78BFA' },
  { id: '4', name: 'Bridal', icon: '💍', color: '#8B5CF6' },
];

export const products: Product[] = [
  // Gold Products
  {
    id: '1',
    name: 'Classic Gold Chain',
    price: 1250,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    description: 'Elegant 22K gold chain with intricate design. Perfect for daily wear and special occasions.',
    material: '22K Gold',
    weight: '15g',
  },
  {
    id: '2',
    name: 'Gold Pendant Set',
    price: 2100,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Beautiful gold pendant set with matching earrings. Crafted with precision and care.',
    material: '22K Gold',
    weight: '25g',
  },
  {
    id: '3',
    name: 'Traditional Gold Bangle',
    price: 3500,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1624436875828-9f2e0893f0e8?w=400',
    description: 'Traditional design gold bangle with detailed craftsmanship. Timeless elegance.',
    material: '22K Gold',
    weight: '40g',
  },
  {
    id: '4',
    name: 'Gold Earrings',
    price: 980,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    description: 'Delicate gold earrings perfect for everyday elegance.',
    material: '18K Gold',
    weight: '8g',
  },

  // Silver Products
  {
    id: '5',
    name: 'Silver Bracelet',
    price: 450,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Contemporary silver bracelet with modern design. Sleek and stylish.',
    material: 'Sterling Silver',
    weight: '20g',
  },
  {
    id: '6',
    name: 'Silver Anklet',
    price: 320,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400',
    description: 'Traditional silver anklet with bell charms. Elegant and graceful.',
    material: 'Sterling Silver',
    weight: '15g',
  },
  {
    id: '7',
    name: 'Silver Necklace',
    price: 680,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Stunning silver necklace with unique pendant design.',
    material: 'Sterling Silver',
    weight: '25g',
  },
  {
    id: '8',
    name: 'Silver Ring Set',
    price: 280,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    description: 'Set of three delicate silver rings with minimalist design.',
    material: 'Sterling Silver',
    weight: '10g',
  },

  // Diamond Products
  {
    id: '9',
    name: 'Diamond Solitaire Ring',
    price: 8500,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    description: 'Brilliant cut diamond solitaire ring. The perfect symbol of eternal love.',
    material: 'Platinum with 1ct Diamond',
    weight: '5g',
  },
  {
    id: '10',
    name: 'Diamond Earrings',
    price: 6200,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    description: 'Sparkling diamond stud earrings with 18K white gold setting.',
    material: '18K White Gold, 0.5ct Diamonds',
    weight: '3g',
  },
  {
    id: '11',
    name: 'Diamond Tennis Bracelet',
    price: 12000,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    description: 'Luxurious tennis bracelet adorned with perfectly matched diamonds.',
    material: '18K White Gold, 2ct Diamonds',
    weight: '12g',
  },
  {
    id: '12',
    name: 'Diamond Pendant',
    price: 5500,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Elegant diamond pendant with delicate chain.',
    material: '18K Gold, 0.3ct Diamond',
    weight: '4g',
  },

  // Bridal Products
  {
    id: '13',
    name: 'Bridal Necklace Set',
    price: 15000,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Complete bridal necklace set with earrings and maang tikka. Traditional craftsmanship.',
    material: '22K Gold with Gemstones',
    weight: '80g',
  },
  {
    id: '14',
    name: 'Wedding Ring Pair',
    price: 4500,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    description: 'Matching wedding ring pair with intricate engraving. Symbol of eternal bond.',
    material: '18K Gold',
    weight: '10g',
  },
  {
    id: '15',
    name: 'Bridal Bangles Set',
    price: 8800,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1624436875828-9f2e0893f0e8?w=400',
    description: 'Set of 6 traditional bridal bangles with detailed artwork.',
    material: '22K Gold',
    weight: '60g',
  },
  {
    id: '16',
    name: 'Bridal Maang Tikka',
    price: 3200,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Exquisite bridal maang tikka with pearls and stones.',
    material: '22K Gold with Pearls',
    weight: '15g',
  },

  // Additional Gold Products
  {
    id: '17',
    name: 'Gold Hoop Earrings',
    price: 1450,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    description: 'Modern gold hoop earrings with brilliant shine. Perfect for casual and party wear.',
    material: '18K Gold',
    weight: '12g',
  },
  {
    id: '18',
    name: 'Gold Kada Bracelet',
    price: 2800,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Traditional gold kada bracelet with intricate patterns. Symbol of strength and elegance.',
    material: '22K Gold',
    weight: '35g',
  },
  {
    id: '19',
    name: 'Gold Coin Pendant',
    price: 1850,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Gold coin pendant with detailed embossing. A classic investment piece.',
    material: '22K Gold',
    weight: '20g',
  },
  {
    id: '20',
    name: 'Gold Temple Jewelry Set',
    price: 5500,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    description: 'Traditional temple jewelry set with goddess motifs. Perfect for religious occasions.',
    material: '22K Gold',
    weight: '45g',
  },

  // Additional Silver Products
  {
    id: '21',
    name: 'Silver Oxidized Earrings',
    price: 380,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    description: 'Bohemian style oxidized silver earrings. Trendy and affordable.',
    material: 'Oxidized Silver',
    weight: '8g',
  },
  {
    id: '22',
    name: 'Silver Chain Necklace',
    price: 890,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Delicate silver chain necklace with adjustable length. Versatile accessory.',
    material: 'Sterling Silver',
    weight: '18g',
  },
  {
    id: '23',
    name: 'Silver Toe Rings',
    price: 220,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    description: 'Set of elegant silver toe rings. Traditional and stylish.',
    material: 'Sterling Silver',
    weight: '5g',
  },
  {
    id: '24',
    name: 'Silver Choker Set',
    price: 1200,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Contemporary silver choker with matching earrings. Modern elegance.',
    material: 'Sterling Silver',
    weight: '30g',
  },

  // Additional Diamond Products
  {
    id: '25',
    name: 'Diamond Halo Ring',
    price: 9500,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    description: 'Stunning halo diamond ring with center stone surrounded by smaller diamonds.',
    material: 'Platinum with 1.2ct Diamonds',
    weight: '6g',
  },
  {
    id: '26',
    name: 'Diamond Studs',
    price: 4800,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    description: 'Classic diamond stud earrings. Timeless beauty for every occasion.',
    material: '18K White Gold, 0.4ct Diamonds',
    weight: '2g',
  },
  {
    id: '27',
    name: 'Diamond Line Bracelet',
    price: 15000,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    description: 'Exquisite line bracelet with perfectly aligned diamonds. Ultimate luxury.',
    material: '18K White Gold, 3ct Diamonds',
    weight: '15g',
  },
  {
    id: '28',
    name: 'Diamond Drop Necklace',
    price: 11500,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    description: 'Elegant diamond drop necklace with cascading stones. Statement piece.',
    material: '18K Gold, 1.5ct Diamonds',
    weight: '8g',
  },

  // Additional Bridal Products
  {
    id: '29',
    name: 'Bridal Jhumka Earrings',
    price: 4200,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    description: 'Traditional bridal jhumka earrings with intricate work. Perfect for the big day.',
    material: '22K Gold with Stones',
    weight: '25g',
  },
  {
    id: '30',
    name: 'Bridal Choker Set',
    price: 18000,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    description: 'Grand bridal choker set with necklace, earrings, and mangtikka. Complete bridal jewelry.',
    material: '22K Gold with Polki Diamonds',
    weight: '100g',
  },
  {
    id: '31',
    name: 'Bridal Armlet Pair',
    price: 5600,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1624436875828-9f2e0893f0e8?w=400',
    description: 'Elegant bridal armlet pair with detailed craftsmanship. Royal accessory.',
    material: '22K Gold',
    weight: '50g',
  },
  {
    id: '32',
    name: 'Bridal Waist Belt',
    price: 12000,
    category: 'Bridal',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    description: 'Traditional bridal waist belt with gemstone embellishments. Statement accessory.',
    material: '22K Gold with Gemstones',
    weight: '75g',
  },
];

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery)
  );
};
