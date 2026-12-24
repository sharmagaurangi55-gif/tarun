export type ProductCategory = 
  | 'All'
  | 'Earrings'
  | 'Necklaces'
  | 'Rings'
  | 'Bracelets'
  | 'Chains'
  | 'Sets';

export type JewelleryStyle = 
  | 'Minimal'
  | 'Elegant'
  | 'Trendy'
  | 'Traditional'
  | 'Statement'
  | 'Cute';

export type OccasionType = 
  | 'Everyday'
  | 'College'
  | 'Office'
  | 'Date Night'
  | 'Party'
  | 'Wedding'
  | 'Traditional'
  | 'Gifting';

export type MetalColor = 'Gold' | 'Silver' | 'Rose Gold';

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  photoUrl?: string;
  location?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'Earrings' | 'Necklaces' | 'Rings' | 'Bracelets' | 'Chains' | 'Sets';
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
  stockQuantity: number;
  sku: string;
  style: JewelleryStyle;
  occasions: OccasionType[];
  metalColour: MetalColor;
  material: string;
  antiTarnishFeatures: string[];
  description: string;
  careInstructions: string;
  dimensions?: string;
  images: {
    front: string;
    side?: string;
    closeup?: string;
    model?: string;
    lifestyle?: string;
    packaging?: string;
  };
  tags: string[];
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: MetalColor;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered';

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Net Banking' | 'Cash on Delivery';
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  trackingStep: number;
  estimatedDelivery: string;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  addresses: {
    id: string;
    title: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }[];
}

export interface StyleGuideLook {
  id: string;
  title: string;
  subtitle: string;
  outfitTag: string;
  description: string;
  image: string;
  tips: string[];
  featuredProductIds: string[];
}

export interface CareTopic {
  id: string;
  title: string;
  summary: string;
  guidelines: string[];
  dos: string[];
  donts: string[];
  videoThumbnail?: string;
  mythVsFact?: {
    myth: string;
    fact: string;
  };
}
