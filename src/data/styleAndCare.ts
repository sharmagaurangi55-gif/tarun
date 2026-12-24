import { StyleGuideLook, CareTopic } from '../types';

export const STYLE_LOOKS: StyleGuideLook[] = [
  {
    id: 'look-1',
    title: 'Jewellery with Jeans & Crisp White Shirt',
    subtitle: 'Effortless Parisian Minimalist Vibe',
    outfitTag: 'Casual / Everyday',
    description: 'Transform high-waisted denim and an oversized cotton shirt into a magazine-worthy ensemble with tactile metal layering.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    tips: [
      'Layer a sleek 3mm herringbone chain with a chunkier paperclip toggle necklace for dimension.',
      'Stack a croissant dome ring on your index finger to draw attention when gesturing.',
      'Stick to warm gold tones to elevate relaxed denim blues.'
    ],
    featuredProductIds: ['gve-p1', 'gve-p4', 'gve-p8']
  },
  {
    id: 'look-2',
    title: 'Jewellery with a Monochrome Black Saree',
    subtitle: 'Dramatic Contemporary Indian Elegance',
    outfitTag: 'Festive / Traditional Modern',
    description: 'A black organza, linen, or chiffon saree creates a striking canvas. Pair with high-gleam gold or polki kundan for arresting glamour.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    tips: [
      'Skip heavy neck sets if your blouse has a high collar; opt for statement starburst drop earrings instead.',
      'For deep sweet-heart or V-neck blouses, our Maya Temple Kundan Set balances the collarbone magnificently.',
      'Add a single sculpted cuff bangle to keep wrists ornate without noisy jingling.'
    ],
    featuredProductIds: ['gve-p6', 'gve-p9', 'gve-p7']
  },
  {
    id: 'look-3',
    title: 'Everyday College Jewellery Routine',
    subtitle: 'Tough Enough for Campus, Chic Enough for Cafes',
    outfitTag: 'Campus / Gen-Z',
    description: 'Jewellery you never have to take off before rush-hour metros, sudden rain showers, or impromptu library study dates.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    tips: [
      'Choose waterproof stainless steel pieces that survive humidity and sweat.',
      'Wear the Amara Evil Eye pendant as your daily signature lucky amulet.',
      'Keep earrings small: Huggies with organic pearls add charm without tugging on backpack straps.'
    ],
    featuredProductIds: ['gve-p10', 'gve-p2', 'gve-p3']
  },
  {
    id: 'look-4',
    title: 'Office & Boardroom Power Jewellery',
    subtitle: 'Crisp, Noise-Free & Clean Symmetry',
    outfitTag: 'Workplace / Corporate',
    description: 'Jewellery that commands respect during high-stakes presentations without distracting clients with excessive noise or bulk.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    tips: [
      'Oval cuffs and bangles that sit flush prevent clattering against computer keyboards.',
      'Choose classic huggies or geometric studs for seamless headphone comfort.',
      'Subtle tennis chains or paperclip chains under blazer lapels convey understated luxury.'
    ],
    featuredProductIds: ['gve-p7', 'gve-p1', 'gve-p11']
  },
  {
    id: 'look-5',
    title: 'Date Night & Candlelight Glow',
    subtitle: 'Romantic Sparkle & Subtle Movement',
    outfitTag: 'Evening / Romantic',
    description: 'Soft lighting demands jewellery with high refractive facets that catch shadows and candlelight with every tilt of your head.',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
    tips: [
      'Drop earrings frame the jawline and accentuate soft updos or wavy hair.',
      'A delicate tennis choker creates an unbroken ribbon of light along your neckline.',
      'Finish with the spinning roman ring or clover bracelet for subtle wrist sparkle.'
    ],
    featuredProductIds: ['gve-p9', 'gve-p11', 'gve-p5']
  }
];

export const CARE_TOPICS: CareTopic[] = [
  {
    id: 'care-1',
    title: 'How to Store Your Jewellery',
    summary: 'Airtight storage prevents airborne sulfur and dust from settling on delicate inlays.',
    guidelines: [
      'Store each piece individually in the soft GVE Jewells zip pouch provided to prevent accidental surface abrasions.',
      'Keep your jewellery in a cool, dry jewelry box away from damp bathroom vanity counters.',
      'Tuck a tiny packet of silica gel into your travel case to absorb monsoonal moisture.'
    ],
    dos: [
      'Use separate pouch compartments for chains to prevent knotting.',
      'Fasten clasps before storing necklaces.'
    ],
    donts: [
      'Never dump all rings and chains into a single open bowl.',
      'Do not store under direct scorching sunlight.'
    ],
    mythVsFact: {
      myth: 'Anti-tarnish jewellery needs to be wrapped in messy tinfoil and sealed forever.',
      fact: 'GVE Jewells 18K PVD coating is vacuum-fused to surgical steel. Normal pouch storage is all that is required for years of shine.'
    }
  },
  {
    id: 'care-2',
    title: 'How to Clean Your Jewellery',
    summary: 'Restore diamond-grade sparkle and mirror gold gleam in less than 3 minutes.',
    guidelines: [
      'Prepare a small bowl of lukewarm water with 2 drops of mild liquid soap.',
      'Submerge your GVE piece for 60 seconds to loosen natural skin oils and cosmetic residue.',
      'Use a soft-bristled baby toothbrush to gently clean intricate prong settings.',
      'Rinse thoroughly under clean running tap water and pat dry with your GVE microfiber cloth.'
    ],
    dos: [
      'Use lint-free microfiber or cotton cloths.',
      'Pat dry gently rather than rubbing forcefully.'
    ],
    donts: [
      'Never use harsh bleaching agents, vinegar, or abrasive baking soda paste.',
      'Do not use sonic jewellery cleaners for mother-of-pearl or shell inlays.'
    ],
    mythVsFact: {
      myth: 'Cleaning jewellery wears down the gold layer.',
      fact: 'Unlike thin electroplated fashion jewellery that rubs off, Physical Vapor Deposition (PVD) bonds at an atomic level and will not dissolve with gentle soap.'
    }
  },
  {
    id: 'care-3',
    title: 'What Is PVD Anti-Tarnish Coating?',
    summary: 'The aerospace technology that makes GVE Jewells 10x more resilient than standard brass jewellery.',
    guidelines: [
      'Standard fashion jewellery uses flash dipping (0.1 micron) over cheap zinc alloys that react with sweat and turn green within days.',
      'GVE Jewells utilizes high-vacuum Physical Vapor Deposition (PVD). Real 18K gold is vaporized into plasma and blasted onto 316L medical-grade stainless steel.',
      'The result is a scratch-resistant, sweat-proof, rust-proof bond that is completely nickel-free and hypoallergenic.'
    ],
    dos: [
      'Wear in the gym, pool, and shower with total peace of mind.',
      'Feel safe if you have sensitive skin or contact dermatitis.'
    ],
    donts: [
      'Avoid scratching against rough granite, sandpaper, or heavy gym barbells.',
      'Avoid dipping into industrial chemical acids.'
    ]
  },
  {
    id: 'care-4',
    title: 'Perfumes, Lotions & Make-up Protocol',
    summary: 'The golden rule: "Last on, first off" keeps your stones sparkling like day one.',
    guidelines: [
      'Apply body lotions, sunscreen, deodorants, and perfumes first. Let them dry for 2 minutes before wearing your jewellery.',
      'Alcohol mists in high-end perfumes will not strip the PVD gold, but can form a cloudy film over cubic zirconia and pearls if sprayed directly.',
      'Before going to bed, remove rings and drop earrings and place them safely in your nightstand pouch.'
    ],
    dos: [
      'Apply perfume to pulse points before wearing necklaces.',
      'Wipe down after outdoor concerts or sweaty days.'
    ],
    donts: [
      'Do not spray aerosol hairspray directly over earrings.'
    ]
  }
];

export const INSTAGRAM_COMMUNITY = [
  {
    id: 'insta-1',
    handle: '@tanya_vogue',
    caption: 'My everyday holy grail ✨ Been wearing the Aurelia herringbone chain for 4 months non-stop! No tarnishing at all @GVEJewells',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    productName: 'Aurelia Minimalist Herringbone Chain',
    likes: 842
  },
  {
    id: 'insta-2',
    handle: '@divya_daily',
    caption: 'Office fit check with @GVEJewells Roman Bangle. Minimalist perfection 🤍',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    productName: 'Sleek Zenith Roman Bangle',
    likes: 620
  },
  {
    id: 'insta-3',
    handle: '@anvi_stylist',
    caption: 'Styled my black saree with @GVEJewells Starburst drops. Everyone thought it was real diamonds!!',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80',
    productName: 'Vesper Starburst Drop Earrings',
    likes: 1205
  },
  {
    id: 'insta-4',
    handle: '@pooja_crafts',
    caption: 'Campus daily essentials: iced latte, notebook & my lucky Evil Eye necklace from @GVEJewells 🧿',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    productName: 'Amara Dainty Evil Eye Necklace',
    likes: 934
  }
];

export const FAQS = [
  {
    category: 'Anti-Tarnish' as const,
    question: 'Is GVE Jewells jewellery truly anti-tarnish and waterproof?',
    answer: 'Yes! Our pieces are crafted from 316L medical-grade stainless steel with high-vacuum 18K Gold PVD (Physical Vapor Deposition) plating. Unlike conventional flash-plated brass that oxidizes and turns black or green, our jewellery is completely waterproof, sweatproof, and corrosion-resistant.'
  },
  {
    category: 'Anti-Tarnish' as const,
    question: 'Will GVE Jewells turn my neck or fingers green?',
    answer: 'Never. The green skin discoloration from cheap jewellery is caused by copper or zinc salts reacting with sweat acidity. GVE Jewells is 100% lead-free, nickel-free, and copper-free, making it completely hypoallergenic for sensitive skin.'
  },
  {
    category: 'Care & Longevity' as const,
    question: 'Can I wear GVE jewellery during workouts, swimming, and daily showers?',
    answer: 'Absolutely. You do not need to take your everyday chains, huggies, or bangles off before washing your hands, taking a shower, or hitting the gym. We recommend giving pieces a quick freshwater rinse after chlorinated swimming pools.'
  },
  {
    category: 'Orders & Shipping' as const,
    question: 'What are the delivery timelines and shipping charges across India?',
    answer: 'We offer FREE Express Shipping across India on all orders over ₹799! For orders below ₹799, a flat shipping fee of ₹60 is applied. Metro cities receive orders in 2–4 business days; other locations typically take 3–5 business days with full SMS & WhatsApp tracking.'
  },
  {
    category: 'Orders & Shipping' as const,
    question: 'What is your return and exchange policy?',
    answer: 'We offer a hassle-free 7-day return and exchange policy from the date of delivery. If you receive a defective piece or the wrong size, contact our support team on WhatsApp or email, and we arrange an easy reverse pickup.'
  },
  {
    category: 'Care & Longevity' as const,
    question: 'How do I find the right jewellery for a specific outfit or occasion?',
    answer: 'Use our signature "Find Your Jewellery" interactive quiz right in our navigation bar! Simply select your occasion, style preference, jewellery type, and budget, and our studio algorithm will match the best pieces for you.'
  }
];
