export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  primeMember: boolean;
  addresses: Address[];
  defaultStoreId: string;
  role?: 'admin' | 'customer';
  isAdmin?: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  zone: string;
  hours: string;
  phone: string;
  hasLockers: boolean;
  lockerName?: string;
  pickupCounter: string;
  distanceKm: number;
  availableForPickupToday: boolean;
  lat: number;
  lng: number;
}

export interface ProductReview {
  id: string;
  userName: string;
  avatarUrl?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isPrime: boolean;
  isBestSeller?: boolean;
  isAmazonChoice?: boolean;
  inStock: boolean;
  stockCount: number;
  availableForStorePickup: boolean;
  estimatedPickupHours: number; // e.g. 2 hours
  features: string[];
  specifications: Record<string, string>;
  description: string;
  reviews: ProductReview[];
  colorVariants?: string[];
  sizeVariants?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  isSavedForLater?: boolean;
}

export type DeliveryType = 'home_delivery' | 'store_pickup';

export type TrackingStatus = 
  | 'confirmed'
  | 'preparing'
  | 'in_transit'
  | 'out_for_delivery'
  | 'ready_for_store_pickup'
  | 'delivered';

export interface TrackingStep {
  status: TrackingStatus;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  completed: boolean;
  current: boolean;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  trackingNumber: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  discount: number;
  total: number;
  deliveryType: DeliveryType;
  shippingAddress?: Address;
  pickupStore?: StoreLocation;
  paymentMethod: {
    type: 'credit_card' | 'store_payment' | 'azon_pay';
    last4?: string;
    brand?: string;
  };
  currentStatus: TrackingStatus;
  trackingSteps: TrackingStep[];
  estimatedDeliveryDate: string;
  pickupCode?: string;
  pickupQrCode?: string;
  pickupPin?: string;
  carrier: string;
  notes?: string;
  customerId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  bannerImage: string;
  subcategories: string[];
}

export type ToastType = 'success' | 'cart' | 'order' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  title?: string;
  text: string;
  type?: ToastType;
  image?: string;
  badge?: string;
  price?: number;
  quantity?: number;
  trackingNumber?: string;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
  createdAt: number;
}

export interface HeroBannerItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaText: string;
  categorySlug: string;
  targetTab?: 'catalog' | 'deals' | 'stores' | 'tracking' | 'home';
  bgGradient: string;
  imageUrl: string;
  active: boolean;
  order: number;
  discountBadge?: string;
}

export interface PromoCardBannerItem {
  id: string;
  title: string;
  subtitle?: string;
  badge: string;
  buttonText: string;
  imageUrl: string;
  categorySlug: string;
  targetTab?: 'catalog' | 'deals' | 'stores' | 'tracking' | 'home';
  bgAccentColor?: string;
  active: boolean;
  order: number;
}
