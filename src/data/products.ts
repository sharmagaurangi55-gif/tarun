import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'gve-p1',
    name: 'Aurelia Minimalist Herringbone Chain',
    slug: 'aurelia-minimalist-herringbone-chain',
    category: 'Chains',
    price: 799,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 142,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 18,
    sku: 'GVE-CHN-001',
    style: 'Minimal',
    occasions: ['Everyday', 'Office', 'College', 'Date Night'],
    metalColour: 'Gold',
    material: '18K Gold PVD on 316L Surgical Stainless Steel',
    antiTarnishFeatures: [
      '10x More Durable 18K Gold PVD Vacuum Plating',
      'Waterproof & Shower-safe',
      'No Green Neck / Hypoallergenic',
      'Sweat & Perfume Resistant'
    ],
    description: 'The iconic fluid herringbone snake chain that glides seamlessly over collarbones. Engineered with vacuum PVD plating to remain gleaming through daily showers, workouts, and college days.',
    careInstructions: 'Rinse with fresh water after heavy sweat or perfume exposure and wipe gently with the provided microfiber cloth.',
    dimensions: 'Length: 40cm + 5cm extension | Width: 3mm',
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['herringbone', 'gold chain', 'everyday', 'anti-tarnish', 'best seller'],
    reviews: [
      {
        id: 'rev-1',
        author: 'Ananya Sharma',
        rating: 5,
        date: '2 days ago',
        title: 'Has not tarnished at all!',
        comment: 'I wear this every single day to my IT office, even during workouts. Genuine anti-tarnish, no skin discoloration whatsoever!',
        verified: true,
        location: 'Bengaluru'
      },
      {
        id: 'rev-2',
        author: 'Kritika Roy',
        rating: 5,
        date: '1 week ago',
        title: 'Perfect sleek shine',
        comment: 'The 18K gold luster looks so high-end! Pairs like a dream with linen shirts and casual tees.',
        verified: true,
        location: 'Mumbai'
      }
    ]
  },
  {
    id: 'gve-p2',
    name: 'Serena Pearl Droplet Huggie Hoops',
    slug: 'serena-pearl-droplet-huggie-hoops',
    category: 'Earrings',
    price: 649,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 98,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 12,
    sku: 'GVE-EAR-002',
    style: 'Elegant',
    occasions: ['Office', 'Date Night', 'Everyday', 'College'],
    metalColour: 'Gold',
    material: '18K Gold PVD on 316L Stainless Steel + Baroque Faux Shell Pearl',
    antiTarnishFeatures: [
      'Non-fading PVD Gold Finish',
      'Ultra Lightweight Click Clasp',
      'Anti-Allergic Ear Posts'
    ],
    description: 'Chic mini gold huggie hoops featuring a lustrous detachable organic pearl drop. Wear them as classic plain hoops by day, and clip on the pearl for dinner dates.',
    careInstructions: 'Keep pearl surface dry from alcohol-based hairsprays to maintain luster.',
    dimensions: 'Hoop Diameter: 14mm | Pearl Drop: 8mm',
    images: {
      front: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['pearl', 'huggie hoops', 'earrings', 'office wear', 'convertible'],
    reviews: [
      {
        id: 'rev-3',
        author: 'Rhea Patel',
        rating: 5,
        date: '3 days ago',
        title: 'Obsessed with the 2-in-1 design',
        comment: 'So lightweight! I frequently forget I am wearing them. Very comfortable for long college lectures.',
        verified: true,
        location: 'Pune'
      }
    ]
  },
  {
    id: 'gve-p3',
    name: 'Celeste Roman Numeral Spinning Ring',
    slug: 'celeste-roman-numeral-spinning-ring',
    category: 'Rings',
    price: 499,
    originalPrice: 799,
    rating: 4.7,
    reviewsCount: 76,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    stockQuantity: 24,
    sku: 'GVE-RNG-003',
    style: 'Trendy',
    occasions: ['College', 'Everyday', 'Gifting'],
    metalColour: 'Rose Gold',
    material: 'Rose Gold PVD Coating on Hypoallergenic Stainless Steel',
    antiTarnishFeatures: [
      'Stress-Relief Smooth Spinner Band',
      'Zero Discoloration in Water & Soaps',
      'Comfort-Fit Interior Curvature'
    ],
    description: 'An elegant fidget spinner band delicately engraved with subtle Roman numerals and shimmering zircon accents. The inner core spins smoothly to ease everyday anxiety in style.',
    careInstructions: 'Safe for daily handwashing and sanitizer use without losing its warm blush shine.',
    dimensions: 'Band Width: 6mm | Standard US sizes 6, 7, 8 available',
    images: {
      front: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['ring', 'rose gold', 'spinning ring', 'under 500', 'trendy'],
    reviews: [
      {
        id: 'rev-4',
        author: 'Pooja Nair',
        rating: 5,
        date: '5 days ago',
        title: 'Best ring under ₹500',
        comment: 'The spinning action is so satisfying during stressful office meetings, and the rose gold colour matches my Apple Watch.',
        verified: true,
        location: 'Kochi'
      }
    ]
  },
  {
    id: 'gve-p4',
    name: 'Iris Paperclip Toggle Chain Necklace',
    slug: 'iris-paperclip-toggle-chain-necklace',
    category: 'Necklaces',
    price: 899,
    originalPrice: 1499,
    rating: 4.9,
    reviewsCount: 115,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 15,
    sku: 'GVE-NCK-004',
    style: 'Statement',
    occasions: ['Party', 'Office', 'Date Night', 'Everyday'],
    metalColour: 'Gold',
    material: '18K Gold Vacuum PVD on Surgical Steel',
    antiTarnishFeatures: [
      'Bold Modern Link Structure',
      'Front-facing T-Bar Toggle Clasp',
      'Waterproof, Sweatproof & Rust-proof'
    ],
    description: 'Statement paperclip rectangular links centered by a sculptural T-bar toggle clasp. Wear the toggle in the front as a focal point or backwards for a seamless link aesthetic.',
    careInstructions: 'Store in your GVE Jewells satin pouch when traveling to avoid link entanglements.',
    dimensions: 'Length: 45cm | Link Size: 12mm x 4mm',
    images: {
      front: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['paperclip chain', 'necklace', 'toggle clasp', 'statement', 'gold'],
    reviews: [
      {
        id: 'rev-5',
        author: 'Divya Sen',
        rating: 5,
        date: '1 week ago',
        title: 'Elevates basic white shirts',
        comment: 'Literally transforms any simple jeans and tee look into Pinterest-worthy styling!',
        verified: true,
        location: 'Delhi NCR'
      }
    ]
  },
  {
    id: 'gve-p5',
    name: 'Elysian Clover Mother-of-Pearl Bracelet',
    slug: 'elysian-clover-mother-of-pearl-bracelet',
    category: 'Bracelets',
    price: 749,
    originalPrice: 1199,
    rating: 4.8,
    reviewsCount: 84,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 9,
    sku: 'GVE-BRC-005',
    style: 'Cute',
    occasions: ['Everyday', 'College', 'Gifting', 'Date Night'],
    metalColour: 'Gold',
    material: '18K Gold Plated 316L Stainless Steel + Black Onyx & White Shell Inlays',
    antiTarnishFeatures: [
      'Double-sided Motif Inlay',
      'Water-Resistant Sealant',
      'Adjustable Lobster Clasp'
    ],
    description: 'Adorned with delicate four-leaf clover motifs symbolizing luck, love, and fortune. Finished with a warm golden cable chain that flatters all skin tones.',
    careInstructions: 'Gently wipe with soft cloth; avoid soaking shell in boiling water.',
    dimensions: 'Length: 16cm + 4cm extender chain',
    images: {
      front: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['clover bracelet', 'bracelet', 'cute', 'gifts for her', 'gold'],
    reviews: [
      {
        id: 'rev-6',
        author: 'Sneha Verma',
        rating: 5,
        date: '4 days ago',
        title: 'Such a pretty bracelet',
        comment: 'Bought this as a gift for my sister, but ended up keeping it for myself! Ordered another one right away.',
        verified: true,
        location: 'Jaipur'
      }
    ]
  },
  {
    id: 'gve-p6',
    name: 'Maya Temple Kundan Fusion Set',
    slug: 'maya-temple-kundan-fusion-set',
    category: 'Sets',
    price: 1599,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 63,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    stockQuantity: 7,
    sku: 'GVE-SET-006',
    style: 'Traditional',
    occasions: ['Wedding', 'Traditional', 'Party'],
    metalColour: 'Gold',
    material: 'High-Luster Anti-Tarnish Brass Base with Micro 24K Gold Polish & Polki Glass Kundan',
    antiTarnishFeatures: [
      'Advanced Clear-Shield Nano Seal against sweat & humidity',
      'Velvet Gift Box packaging included',
      'Matching Jhumka Earrings & Maang Tikka compatible'
    ],
    description: 'A modern Indo-Western fusion choker and earring set. Designed for contemporary festive occasions where you want traditional elegance without heavy, painful neckpieces.',
    careInstructions: 'Keep in the provided zip pouch with silica gel. Avoid direct contact with floral sprays.',
    dimensions: 'Choker adjustable dori fits all neck sizes | Earring drop: 4.5cm',
    images: {
      front: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['jewellery set', 'traditional', 'wedding', 'saree', 'kundan'],
    reviews: [
      {
        id: 'rev-7',
        author: 'Meera Deshmukh',
        rating: 5,
        date: '6 days ago',
        title: 'Wore it for my cousin’s sangeet',
        comment: 'Danced all night and not a drop of tarnish or irritation on my sensitive collarbone. Stunning work!',
        verified: true,
        location: 'Hyderabad'
      }
    ]
  },
  {
    id: 'gve-p7',
    name: 'Sleek Zenith Roman Bangle Bracelet',
    slug: 'sleek-zenith-roman-bangle-bracelet',
    category: 'Bracelets',
    price: 849,
    originalPrice: 1399,
    rating: 4.8,
    reviewsCount: 92,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 14,
    sku: 'GVE-BRC-007',
    style: 'Minimal',
    occasions: ['Office', 'Everyday', 'Date Night'],
    metalColour: 'Silver',
    material: 'Rhodium & Titanium Mirror Polished 316L Stainless Steel',
    antiTarnishFeatures: [
      'Spring Push Clasp for easy one-handed wear',
      'Scratch-resistant High Polished Surface',
      'Never tarnishes or rusts'
    ],
    description: 'An architectural oval wrist cuff crafted in shimmering silver tone. Designed to sit flush with your wrist so you can type comfortably on laptops all day.',
    careInstructions: 'Clean with a damp microfiber cloth. Safe in water and sanitizer.',
    dimensions: 'Inner circumference: 17cm (suits 2.4 and 2.6 wrist sizes)',
    images: {
      front: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['bangle', 'silver', 'office', 'minimal', 'cuff'],
    reviews: [
      {
        id: 'rev-8',
        author: 'Tanvi Joshi',
        rating: 5,
        date: '2 weeks ago',
        title: 'Subtle and sophisticated',
        comment: 'Matches my silver laptop and rings. Excellent click mechanism that stays shut.',
        verified: true,
        location: 'Chandigarh'
      }
    ]
  },
  {
    id: 'gve-p8',
    name: 'Lola Chunky Croissant Dome Ring',
    slug: 'lola-chunky-croissant-dome-ring',
    category: 'Rings',
    price: 449,
    originalPrice: 699,
    rating: 4.7,
    reviewsCount: 110,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 3,
    sku: 'GVE-RNG-008',
    style: 'Trendy',
    occasions: ['College', 'Everyday', 'Party'],
    metalColour: 'Gold',
    material: '18K Gold PVD Plated 316L Stainless Steel',
    antiTarnishFeatures: [
      'Hollow Interior for Feathery Weight',
      'Comfort Ergonomic Curved Band',
      'Waterproof Anti-Fading Gold'
    ],
    description: 'The Parisian-inspired croissant dome ring that French fashion editors rave about. Chunky statement volume that feels weightless on the index or thumb finger.',
    careInstructions: 'No special maintenance required. Wear freely in swimming pools or showers.',
    dimensions: 'Band thickness: 7mm taper to 3mm | US Size 7',
    images: {
      front: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['croissant ring', 'rings under 500', 'trendy', 'gold', 'chunky'],
    reviews: [
      {
        id: 'rev-9',
        author: 'Swati Agarwal',
        rating: 5,
        date: '1 week ago',
        title: 'Unbelievable value for ₹449',
        comment: 'Looks just like luxury brand rings that cost ₹5,000+. Definitely buying another for my bestie.',
        verified: true,
        location: 'Kolkata'
      }
    ]
  },
  {
    id: 'gve-p9',
    name: 'Vesper Starburst Solitaire Drop Earrings',
    slug: 'vesper-starburst-solitaire-drop-earrings',
    category: 'Earrings',
    price: 599,
    originalPrice: 899,
    rating: 4.8,
    reviewsCount: 68,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    stockQuantity: 16,
    sku: 'GVE-EAR-009',
    style: 'Statement',
    occasions: ['Date Night', 'Party', 'Wedding'],
    metalColour: 'Gold',
    material: '18K Gold Plated Steel + Hand-set 5A Cubic Zirconia',
    antiTarnishFeatures: [
      'Diamond-cut Facets with Brilliant Sparkle',
      'Nickel-safe Stud Closure',
      'Tarnish Guard Coating'
    ],
    description: 'Celestial starburst drops encrusted with diamond-grade cubic zirconia that capture the glow of candlelight. A must-have for date nights and cocktail evenings.',
    careInstructions: 'Avoid spraying perfume directly onto the stones to keep the facets sparkling.',
    dimensions: 'Drop Length: 3.2cm',
    images: {
      front: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['starburst earrings', 'date night', 'party', 'sparkling', 'gold'],
    reviews: [
      {
        id: 'rev-10',
        author: 'Ishita Kapoor',
        rating: 5,
        date: '3 days ago',
        title: 'Sparkles like real diamonds',
        comment: 'Received compliments from everyone on my anniversary dinner. Very high quality craftsmanship.',
        verified: true,
        location: 'Mumbai'
      }
    ]
  },
  {
    id: 'gve-p10',
    name: 'Amara Dainty Evil Eye Pendant Necklace',
    slug: 'amara-dainty-evil-eye-pendant-necklace',
    category: 'Necklaces',
    price: 699,
    originalPrice: 1099,
    rating: 4.9,
    reviewsCount: 138,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 22,
    sku: 'GVE-NCK-010',
    style: 'Cute',
    occasions: ['Everyday', 'College', 'Gifting'],
    metalColour: 'Gold',
    material: '18K Gold PVD on 316L Stainless Steel + Enamel & Crystal Eye',
    antiTarnishFeatures: [
      'Protective Eye Symbol with Royal Blue Enamel',
      'Waterproof Cable Chain',
      'Non-Allergic Daily Wear'
    ],
    description: 'Keep good energy close and negative vibes far away. The Amara necklace features a miniature gold evil eye pendant with vibrant cobalt blue inlay and micro crystal pupil.',
    careInstructions: 'Safe for bathing and handwashing.',
    dimensions: 'Chain: 42cm + 5cm extension | Pendant: 10mm',
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['evil eye', 'cute necklace', 'gold', 'daily wear', 'gifting'],
    reviews: [
      {
        id: 'rev-11',
        author: 'Nandini Das',
        rating: 5,
        date: '5 days ago',
        title: 'My lucky charm',
        comment: 'I never take this off! Slept, showered, and studied with it for 3 months, still looks brand new.',
        verified: true,
        location: 'Noida'
      }
    ]
  },
  {
    id: 'gve-p11',
    name: 'Kaia Beaded Tennis Chain Choker',
    slug: 'kaia-beaded-tennis-chain-choker',
    category: 'Chains',
    price: 949,
    originalPrice: 1599,
    rating: 4.8,
    reviewsCount: 72,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    stockQuantity: 11,
    sku: 'GVE-CHN-011',
    style: 'Elegant',
    occasions: ['Party', 'Date Night', 'Office', 'Wedding'],
    metalColour: 'Silver',
    material: 'Triple Platinum-Plated 316L Stainless Steel + 3mm Round Cubic Zirconia',
    antiTarnishFeatures: [
      'Four-Prong Secure Stone Setting',
      'Double Safety Box Clasp',
      'Rhodium Anti-Tarnish Infusion'
    ],
    description: 'The viral tennis choker reimagined for the modern Indian woman. Micro-prongs hold each stone firmly in place, resisting snagging on silk sarees or chiffon tops.',
    careInstructions: 'Rinse with warm soapy water to dislodge skin dust from behind the stones.',
    dimensions: 'Length: 36cm + 7cm extension | Stone size: 3mm',
    images: {
      front: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['tennis chain', 'choker', 'silver', 'sparkling', 'anti-tarnish'],
    reviews: [
      {
        id: 'rev-12',
        author: 'Simran Chadha',
        rating: 5,
        date: '2 weeks ago',
        title: 'Luxury look without luxury price',
        comment: 'Looks identical to high jewellery. The silver shine does not turn yellow or dull.',
        verified: true,
        location: 'Amritsar'
      }
    ]
  },
  {
    id: 'gve-p12',
    name: 'Sia Layered Coin & Beaded Duo Set',
    slug: 'sia-layered-coin-beaded-duo-set',
    category: 'Sets',
    price: 1199,
    originalPrice: 1899,
    rating: 4.9,
    reviewsCount: 88,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stockQuantity: 8,
    sku: 'GVE-SET-012',
    style: 'Trendy',
    occasions: ['College', 'Everyday', 'Date Night'],
    metalColour: 'Gold',
    material: '18K Gold PVD Coated Surgical Stainless Steel',
    antiTarnishFeatures: [
      'Pre-Layered Anti-Tangle Dual Clasp Attachment',
      'Hammered Medallion Coin with Roman Emblems',
      'Water & Sweatproof Lifetime Durability'
    ],
    description: 'Eliminate neck clutter! This pre-curated 2-piece set pairs a beaded satellite chain with an artisanal hammered coin pendant, connected with a single smart clasp that prevents tangling.',
    careInstructions: 'Hang freely on a hook or keep flat in pouch.',
    dimensions: 'Top Chain: 38cm | Bottom Chain: 46cm + 5cm extension',
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      closeup: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=800&q=80',
      model: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
    },
    tags: ['layered set', 'coin necklace', 'gold', 'anti-tangle', 'trendy'],
    reviews: [
      {
        id: 'rev-13',
        author: 'Ridhima Saxena',
        rating: 5,
        date: '4 days ago',
        title: 'No more untangling nightmares',
        comment: 'The combined clasp is genius! Gives the perfect layered Instagram aesthetic in 5 seconds flat.',
        verified: true,
        location: 'Lucknow'
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'All', name: 'All Pieces', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80' },
  { id: 'Earrings', name: 'Earrings', icon: 'CircleDot', image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80' },
  { id: 'Necklaces', name: 'Necklaces', icon: 'Flame', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80' },
  { id: 'Rings', name: 'Rings', icon: 'Circle', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80' },
  { id: 'Bracelets', name: 'Bracelets', icon: 'Layers', image: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=600&q=80' },
  { id: 'Chains', name: 'Chains', icon: 'Link', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80' },
  { id: 'Sets', name: 'Jewellery Sets', icon: 'Package', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80' }
];
