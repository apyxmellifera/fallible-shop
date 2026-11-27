import type { Image, Product, ProductSpecification } from './types'

// Helper to create specifications
const createSpecs = (specs: Record<string, string>): ProductSpecification[] => {
  return Object.entries(specs).map(([label, value]) => ({ label, value }))
}

// Helper to create multiple images for a product
const createImages = (baseUrl: string, count: number = 4): Image[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    url: `${baseUrl}?w=800&auto=format&fit=crop&q=80&variant=${i + 1}`,
    alt: `Product image ${i + 1}`,
    thumbnail: `${baseUrl}?w=200&auto=format&fit=crop&q=80&variant=${i + 1}`,
  }))
}
export const mockProducts: Product[] = [
  // 1. iPhone 15 Pro Max
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    slug: 'iphone-15-pro-max',
    description: 'The most powerful iPhone ever with titanium design, A17 Pro chip, and advanced camera system. Features include ProMotion display, always-on display, Dynamic Island, and the most advanced camera system ever on iPhone.',
    shortDescription: 'Titanium design with A17 Pro chip',
    price: 1199,
    compareAtPrice: 1299,
    currency: 'USD',
    sku: 'IPHONE-15-PRO-MAX',
    stock: 50,
    isInStock: true,
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1696446702094-75dd0fae2564?w=800',
        alt: 'iPhone 15 Pro Max front view',
        thumbnail: 'https://images.unsplash.com/photo-1696446702094-75dd0fae2564?w=200',
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
        alt: 'iPhone 15 Pro Max titanium design',
        thumbnail: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200',
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
        alt: 'iPhone 15 Pro Max camera system',
        thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200',
      },
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1592286927505-b788b70245e8?w=800',
        alt: 'iPhone 15 Pro Max display',
        thumbnail: 'https://images.unsplash.com/photo-1592286927505-b788b70245e8?w=200',
      },
    ],
    thumbnail: 'https://images.unsplash.com/photo-1696446702094-75dd0fae2564?w=400',
    category: { id: 1, name: 'Smartphones', slug: 'smartphones' },
    subcategory: { id: 101, name: 'iOS Phones', slug: 'ios-phones', categoryId: 1 },
    brand: 'Apple',
    tags: ['flagship', 'premium', '5g', 'ios'],
    rating: 4.8,
    reviewCount: 234,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Display': '6.7-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '256GB, 512GB, 1TB',
      'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
      'Battery': 'Up to 29 hours video playback',
      'Operating System': 'iOS 17',
      'Water Resistance': 'IP68',
      'Materials': 'Titanium frame with textured matte glass',
      'Connectivity': '5G, WiFi 6E, Bluetooth 5.3',
      'Dimensions': '159.9 x 76.7 x 8.25 mm',
      'Weight': '221g',
    }),
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },

  // 2. Samsung Galaxy S24 Ultra
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'Premium Android flagship with S Pen, 200MP camera, and AI-powered features. The ultimate productivity powerhouse with Galaxy AI integration.',
    shortDescription: '200MP camera with S Pen included',
    price: 1299,
    compareAtPrice: 1399,
    currency: 'USD',
    sku: 'GALAXY-S24-ULTRA',
    stock: 35,
    isInStock: true,
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
        alt: 'Samsung Galaxy S24 Ultra front',
        thumbnail: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200',
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800',
        alt: 'Samsung Galaxy S24 Ultra with S Pen',
        thumbnail: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=200',
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
        alt: 'Samsung Galaxy S24 Ultra camera',
        thumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200',
      },
      {
        id: 4,
        url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        alt: 'Samsung Galaxy S24 Ultra video review',
        thumbnail: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200',
      },
    ],
    thumbnail: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    category: { id: 1, name: 'Smartphones', slug: 'smartphones' },
    subcategory: { id: 102, name: 'Android Phones', slug: 'android-phones', categoryId: 1 },
    brand: 'Samsung',
    tags: ['flagship', 'android', '5g', 's-pen'],
    rating: 4.7,
    reviewCount: 189,
    isFeatured: true,
    isTrending: false,
    specifications: createSpecs({
      'Display': '6.8-inch Dynamic AMOLED 2X, 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB, 512GB, 1TB',
      'Camera': '200MP Main, 50MP Telephoto, 12MP Ultra Wide',
      'Battery': '5000mAh with 45W fast charging',
      'Operating System': 'Android 14 with One UI 6',
      'S Pen': 'Included with Bluetooth support',
      'Water Resistance': 'IP68',
      'Connectivity': '5G, WiFi 7, Bluetooth 5.3',
    }),
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },

  // 3. Google Pixel 8 Pro
  {
    id: 3,
    name: 'Google Pixel 8 Pro',
    slug: 'google-pixel-8-pro',
    description: 'Google\'s flagship with advanced AI capabilities, exceptional camera system, and pure Android experience.',
    shortDescription: 'AI-powered photography excellence',
    price: 999,
    compareAtPrice: 1099,
    currency: 'USD',
    sku: 'PIXEL-8-PRO',
    stock: 42,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1598327105666-5b89351aff97', 4),
    thumbnail: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    category: { id: 1, name: 'Smartphones', slug: 'smartphones' },
    subcategory: { id: 102, name: 'Android Phones', slug: 'android-phones', categoryId: 1 },
    brand: 'Google',
    tags: ['android', 'camera', 'ai', '5g'],
    rating: 4.6,
    reviewCount: 156,
    isFeatured: false,
    isTrending: true,
    specifications: createSpecs({
      'Display': '6.7-inch LTPO OLED, 120Hz',
      'Processor': 'Google Tensor G3',
      'RAM': '12GB',
      'Storage': '128GB, 256GB, 512GB',
      'Camera': '50MP Main, 48MP Ultra Wide, 48MP Telephoto',
      'Battery': '5050mAh with 30W fast charging',
      'Operating System': 'Android 14',
      'Special Features': 'Magic Eraser, Best Take, Audio Magic Eraser',
      'Water Resistance': 'IP68',
    }),
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-08T00:00:00Z',
  },

  // 4. MacBook Pro M3 16-inch
  {
    id: 4,
    name: 'MacBook Pro M3 16-inch',
    slug: 'macbook-pro-m3-16',
    description: 'Supercharged by M3 Pro or M3 Max chip for extreme performance and battery life. Perfect for professionals and creators.',
    shortDescription: 'M3 Pro chip with stunning display',
    price: 2499,
    compareAtPrice: 2699,
    currency: 'USD',
    sku: 'MBP-M3-16',
    stock: 20,
    isInStock: true,
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
        alt: 'MacBook Pro M3 16-inch',
        thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200',
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800',
        alt: 'MacBook Pro display',
        thumbnail: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200',
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
        alt: 'MacBook Pro keyboard',
        thumbnail: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200',
      },
      {
        id: 4,
        url: 'https://www.w3schools.com/html/movie.mp4',
        alt: 'MacBook Pro M3 video review',
        thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200',
      },
    ],
    thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    category: { id: 2, name: 'Laptops', slug: 'laptops' },
    subcategory: { id: 201, name: 'MacBooks', slug: 'macbooks', categoryId: 2 },
    brand: 'Apple',
    tags: ['professional', 'creative', 'performance'],
    rating: 4.9,
    reviewCount: 156,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Display': '16.2-inch Liquid Retina XDR',
      'Resolution': '3456 x 2234 pixels',
      'Chip': 'Apple M3 Pro or M3 Max',
      'Memory': '18GB, 36GB, 48GB unified memory',
      'Storage': '512GB, 1TB, 2TB, 4TB SSD',
      'Battery Life': 'Up to 22 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '2.15 kg',
    }),
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
  },

  // 5. Dell XPS 15
  {
    id: 5,
    name: 'Dell XPS 15',
    slug: 'dell-xps-15',
    description: 'Premium Windows laptop with stunning InfinityEdge display and powerful performance for professionals.',
    shortDescription: 'InfinityEdge display powerhouse',
    price: 1799,
    currency: 'USD',
    sku: 'DELL-XPS-15',
    stock: 28,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1593642632823-8f785ba67e45', 4),
    thumbnail: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400',
    category: { id: 2, name: 'Laptops', slug: 'laptops' },
    subcategory: { id: 202, name: 'Windows Laptops', slug: 'windows-laptops', categoryId: 2 },
    brand: 'Dell',
    tags: ['professional', 'windows', 'business'],
    rating: 4.5,
    reviewCount: 132,
    isFeatured: false,
    isTrending: false,
    specifications: createSpecs({
      'Display': '15.6-inch 4K OLED InfinityEdge',
      'Processor': 'Intel Core i7-13700H',
      'RAM': '16GB DDR5',
      'Storage': '512GB NVMe SSD',
      'Graphics': 'NVIDIA GeForce RTX 4050',
      'Battery': 'Up to 12 hours',
      'Operating System': 'Windows 11 Pro',
      'Weight': '1.86 kg',
    }),
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },

  // 6. Lenovo ThinkPad X1 Carbon
  {
    id: 6,
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    slug: 'lenovo-thinkpad-x1-carbon-gen-11',
    description: 'Ultra-lightweight business laptop with legendary ThinkPad durability and all-day battery life.',
    shortDescription: 'Business-class ultrabook',
    price: 1649,
    compareAtPrice: 1849,
    currency: 'USD',
    sku: 'THINKPAD-X1-11',
    stock: 18,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1588872657578-7efd1f1555ed', 4),
    thumbnail: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400',
    category: { id: 2, name: 'Laptops', slug: 'laptops' },
    subcategory: { id: 202, name: 'Windows Laptops', slug: 'windows-laptops', categoryId: 2 },
    brand: 'Lenovo',
    tags: ['business', 'lightweight', 'durable'],
    rating: 4.7,
    reviewCount: 98,
    isFeatured: false,
    isTrending: false,
    specifications: createSpecs({
      'Display': '14-inch WUXGA IPS',
      'Processor': 'Intel Core i7-1365U',
      'RAM': '16GB LPDDR5',
      'Storage': '512GB PCIe SSD',
      'Battery': 'Up to 16 hours',
      'Weight': '1.12 kg',
      'Keyboard': 'Legendary ThinkPad keyboard',
      'Security': 'Fingerprint reader, IR camera',
    }),
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },

  // 7. iPad Pro M2 12.9-inch
  {
    id: 7,
    name: 'iPad Pro M2 12.9-inch',
    slug: 'ipad-pro-m2-12-9',
    description: 'The ultimate iPad experience with M2 chip, Liquid Retina XDR display, and Apple Pencil Pro support.',
    shortDescription: 'M2 chip meets XDR display',
    price: 1099,
    compareAtPrice: 1199,
    currency: 'USD',
    sku: 'IPAD-PRO-M2-129',
    stock: 45,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0', 4),
    thumbnail: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    category: { id: 3, name: 'Tablets', slug: 'tablets' },
    subcategory: { id: 301, name: 'iPads', slug: 'ipads', categoryId: 3 },
    brand: 'Apple',
    tags: ['tablet', 'creative', 'productivity'],
    rating: 4.8,
    reviewCount: 201,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Display': '12.9-inch Liquid Retina XDR',
      'Chip': 'Apple M2',
      'Storage': '128GB, 256GB, 512GB, 1TB, 2TB',
      'Camera': '12MP Wide, 10MP Ultra Wide',
      'Battery': 'Up to 10 hours',
      'Apple Pencil': 'Supports Apple Pencil (2nd gen)',
      'Connectivity': 'WiFi 6E, 5G (cellular models)',
    }),
    createdAt: '2023-12-28T00:00:00Z',
    updatedAt: '2023-12-28T00:00:00Z',
  },

  // 8. Samsung Galaxy Tab S9
  {
    id: 8,
    name: 'Samsung Galaxy Tab S9',
    slug: 'samsung-galaxy-tab-s9',
    description: 'Premium Android tablet with Dynamic AMOLED 2X display, S Pen included, and desktop-class productivity.',
    shortDescription: 'Premium Android tablet with S Pen',
    price: 799,
    compareAtPrice: 899,
    currency: 'USD',
    sku: 'TAB-S9',
    stock: 38,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1561154464-82e9adf32764', 4),
    thumbnail: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400',
    category: { id: 3, name: 'Tablets', slug: 'tablets' },
    subcategory: { id: 302, name: 'Android Tablets', slug: 'android-tablets', categoryId: 3 },
    brand: 'Samsung',
    tags: ['tablet', 'android', 's-pen'],
    rating: 4.6,
    reviewCount: 167,
    isFeatured: false,
    isTrending: false,
    specifications: createSpecs({
      'Display': '11-inch Dynamic AMOLED 2X, 120Hz',
      'Processor': 'Snapdragon 8 Gen 2',
      'RAM': '8GB',
      'Storage': '128GB, 256GB',
      'S Pen': 'Included',
      'Battery': '8400mAh',
      'Operating System': 'Android 13 with One UI 5.1',
    }),
    createdAt: '2023-12-25T00:00:00Z',
    updatedAt: '2023-12-25T00:00:00Z',
  },

  // 9. Apple Watch Series 9
  {
    id: 9,
    name: 'Apple Watch Series 9',
    slug: 'apple-watch-series-9',
    description: 'Most advanced Apple Watch with new S9 chip, brighter display, and Double Tap gesture.',
    shortDescription: 'New S9 chip with Double Tap',
    price: 399,
    compareAtPrice: 449,
    currency: 'USD',
    sku: 'WATCH-S9',
    stock: 67,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1579586337278-3befd40fd17a', 4),
    thumbnail: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400',
    category: { id: 4, name: 'Smartwatches', slug: 'smartwatches' },
    subcategory: { id: 401, name: 'Apple Watch', slug: 'apple-watch', categoryId: 4 },
    brand: 'Apple',
    tags: ['smartwatch', 'fitness', 'health'],
    rating: 4.7,
    reviewCount: 289,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Display': 'Always-On Retina LTPO OLED',
      'Chip': 'S9 SiP',
      'Storage': '64GB',
      'Battery': 'Up to 18 hours',
      'Health Features': 'ECG, Blood Oxygen, Temperature sensing',
      'Water Resistance': '50m',
      'Connectivity': 'GPS, Cellular (optional)',
    }),
    createdAt: '2023-12-20T00:00:00Z',
    updatedAt: '2023-12-20T00:00:00Z',
  },

  // 10. Samsung Galaxy Watch 6
  {
    id: 10,
    name: 'Samsung Galaxy Watch 6',
    slug: 'samsung-galaxy-watch-6',
    description: 'Feature-rich Android smartwatch with advanced health tracking and seamless Samsung ecosystem integration.',
    shortDescription: 'Advanced health tracking',
    price: 299,
    compareAtPrice: 349,
    currency: 'USD',
    sku: 'GALAXY-WATCH-6',
    stock: 52,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1617043786394-f977fa12eddf', 4),
    thumbnail: 'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=400',
    category: { id: 4, name: 'Smartwatches', slug: 'smartwatches' },
    subcategory: { id: 402, name: 'Wear OS Watches', slug: 'wear-os-watches', categoryId: 4 },
    brand: 'Samsung',
    tags: ['smartwatch', 'android', 'fitness'],
    rating: 4.5,
    reviewCount: 213,
    isFeatured: false,
    isTrending: false,
    specifications: createSpecs({
      'Display': '1.5-inch Super AMOLED',
      'Processor': 'Exynos W930',
      'Storage': '16GB',
      'Battery': 'Up to 40 hours',
      'Health Features': 'Body composition, Sleep tracking, HR monitoring',
      'Operating System': 'Wear OS 4 with One UI Watch 5',
    }),
    createdAt: '2023-12-18T00:00:00Z',
    updatedAt: '2023-12-18T00:00:00Z',
  },

  // 11. AirPods Pro 2nd Generation
  {
    id: 11,
    name: 'AirPods Pro 2nd Generation',
    slug: 'airpods-pro-2nd-gen',
    description: 'Premium wireless earbuds with active noise cancellation, spatial audio, and adaptive transparency.',
    shortDescription: 'Premium ANC earbuds',
    price: 249,
    compareAtPrice: 279,
    currency: 'USD',
    sku: 'AIRPODS-PRO-2',
    stock: 89,
    isInStock: true,
    images: createImages('https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7', 4),
    thumbnail: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
    category: { id: 5, name: 'Headphones', slug: 'headphones' },
    subcategory: { id: 501, name: 'Wireless Earbuds', slug: 'wireless-earbuds', categoryId: 5 },
    brand: 'Apple',
    tags: ['wireless', 'anc', 'premium'],
    rating: 4.8,
    reviewCount: 456,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Chip': 'Apple H2',
      'Active Noise Cancellation': 'Yes, up to 2x better',
      'Transparency Mode': 'Adaptive',
      'Battery Life': 'Up to 6 hours (ANC on)',
      'Charging Case': 'MagSafe, up to 30 hours total',
      'Water Resistance': 'IPX4',
      'Audio': 'Spatial audio with dynamic head tracking',
    }),
    createdAt: '2023-12-15T00:00:00Z',
    updatedAt: '2023-12-15T00:00:00Z',
  },

  // 12. Sony WH-1000XM5
  {
    id: 12,
    name: 'Sony WH-1000XM5',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation over-ear headphones with exceptional sound quality and 30-hour battery life.',
    shortDescription: 'Best-in-class noise cancellation',
    price: 399,
    compareAtPrice: 449,
    currency: 'USD',
    sku: 'SONY-WH1000XM5',
    stock: 44,
    isInStock: true,
    images: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        alt: 'Sony WH-1000XM5',
        thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
        alt: 'Sony WH-1000XM5 side view',
        thumbnail: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200',
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800',
        alt: 'Sony WH-1000XM5 controls',
        thumbnail: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=200',
      },
      {
        id: 4,
        url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
        alt: 'Sony WH-1000XM5 video demo',
        thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
      },
    ],
    thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: { id: 5, name: 'Headphones', slug: 'headphones' },
    subcategory: { id: 502, name: 'Over-Ear Headphones', slug: 'over-ear-headphones', categoryId: 5 },
    brand: 'Sony',
    tags: ['wireless', 'anc', 'premium', 'over-ear'],
    rating: 4.9,
    reviewCount: 387,
    isFeatured: true,
    isTrending: true,
    specifications: createSpecs({
      'Driver': '30mm',
      'Active Noise Cancellation': 'Industry-leading with 8 microphones',
      'Battery Life': 'Up to 30 hours',
      'Quick Charge': '3 min charge = 3 hours playback',
      'Connectivity': 'Bluetooth 5.2, multipoint pairing',
      'Weight': '250g',
      'Codec Support': 'LDAC, AAC, SBC',
    }),
    createdAt: '2023-12-12T00:00:00Z',
    updatedAt: '2023-12-12T00:00:00Z',
  },
]


/**
 * Get product by slug
 */
export const getProductBySlug = (slug: string): Product | undefined => {
  return mockProducts.find((product) => product.slug === slug)
}

/**
 * Get product by ID
 */
export const getProductById = (id: number): Product | undefined => {
  return mockProducts.find((product) => product.id === id)
}

/**
 * Get products by category ID
 */
export const getProductsByCategory = (categoryId: number): Product[] => {
  return mockProducts.filter((product) => product.category.id === categoryId)
}

/**
 * Get products by subcategory ID
 */
export const getProductsBySubcategory = (subcategoryId: number): Product[] => {
  return mockProducts.filter((product) => product.subcategory?.id === subcategoryId)
}

/**
 * Get products by brand
 */
export const getProductsByBrand = (brand: string): Product[] => {
  return mockProducts.filter((product) => product.brand === brand)
}

/**
 * Search products by query
 */
export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase()
  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.brand?.toLowerCase().includes(lowerQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  )
}