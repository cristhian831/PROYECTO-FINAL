import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, CartItem, Order, StoreLocation, TrackingStatus, DeliveryType, CategoryItem, ToastMessage, ToastType, HeroBannerItem, PromoCardBannerItem } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { AZON_STORES } from '../data/stores';
import { INITIAL_ORDERS } from '../data/initialOrders';
import { INITIAL_HERO_BANNERS, INITIAL_PROMO_BANNERS } from '../data/banners';

interface StoreContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isAdminUser: boolean;
  login: (email: string, password?: string, name?: string) => boolean;
  register: (name: string, email: string, phone: string, storeId?: string) => void;
  logout: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;

  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  addProduct: (productData: Omit<Product, 'id' | 'reviews'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateProductStock: (id: string, newStock: number) => void;
  resetInventoryToDefault: () => void;

  categories: CategoryItem[];
  updateCategoryName: (categoryId: string, newName: string) => void;
  updateCategory: (categoryId: string, updates: Partial<CategoryItem>) => void;
  resetCategoriesToDefault: () => void;

  // Hero Banners & Promotions Management
  heroBanners: HeroBannerItem[];
  addHeroBanner: (bannerData: Omit<HeroBannerItem, 'id'>) => HeroBannerItem;
  updateHeroBanner: (id: string, updates: Partial<HeroBannerItem>) => void;
  deleteHeroBanner: (id: string) => void;
  moveHeroBanner: (id: string, direction: 'up' | 'down') => void;
  toggleHeroBannerActive: (id: string) => void;
  resetHeroBannersToDefault: () => void;
  clearAllHeroBanners: () => void;

  promoBanners: PromoCardBannerItem[];
  addPromoBanner: (promoData: Omit<PromoCardBannerItem, 'id'>) => PromoCardBannerItem;
  updatePromoBanner: (id: string, updates: Partial<PromoCardBannerItem>) => void;
  deletePromoBanner: (id: string) => void;
  togglePromoBannerActive: (id: string) => void;
  resetPromoBannersToDefault: () => void;

  cart: CartItem[];
  savedForLater: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string, selectedSize?: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  saveForLater: (productId: string) => void;
  moveToCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  wishlist: string[]; // Product IDs
  toggleWishlist: (productId: string) => void;

  orders: Order[];
  activeTrackingOrder: Order | null;
  setActiveTrackingOrder: (order: Order | null) => void;
  createOrder: (orderData: Partial<Order>) => Order;
  advanceOrderTracking: (orderId: string) => void;
  resetOrderTracking: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: TrackingStatus) => void;

  stores: StoreLocation[];
  selectedStore: StoreLocation;
  setSelectedStore: (store: StoreLocation) => void;
  updateStore: (storeId: string, updates: Partial<StoreLocation>) => void;
  resetStoresToDefault: () => void;
  isStoreModalOpen: boolean;
  setIsStoreModalOpen: (open: boolean) => void;

  // Search & Filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedPriceRange: [number, number];
  setSelectedPriceRange: (range: [number, number]) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  onlyPrime: boolean;
  setOnlyPrime: (val: boolean) => void;
  onlyStorePickup: boolean;
  setOnlyStorePickup: (val: boolean) => void;
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'best_seller';
  setSortBy: (sort: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'best_seller') => void;

  // Navigation
  activeTab: 'home' | 'catalog' | 'cart' | 'orders' | 'tracking' | 'stores' | 'account' | 'deals' | 'admin';
  setActiveTab: (tab: 'home' | 'catalog' | 'cart' | 'orders' | 'tracking' | 'stores' | 'account' | 'deals' | 'admin') => void;
  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (text: string, type?: ToastType, options?: Partial<Omit<ToastMessage, 'id' | 'text' | 'type'>>) => void;
  showCartToast: (product: Product, quantity?: number, selectedColor?: string) => void;
  showOrderToast: (order: Order) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_USER: User = {
  id: 'user-carlos-01',
  name: 'Carlos Mendoza',
  email: 'carlos.mendoza@shopsespress.com',
  phone: '+52 55 1234 5678',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  primeMember: true,
  role: 'customer',
  isAdmin: false,
  defaultStoreId: 'store-centro-01',
  addresses: [
    {
      id: 'addr-01',
      label: 'Casa',
      fullName: 'Carlos Mendoza Ruiz',
      street: 'Av. Paseo de la Reforma 222, Depto 14B',
      city: 'Ciudad de México',
      state: 'CDMX',
      zipCode: '06600',
      country: 'México',
      isDefault: true,
    },
    {
      id: 'addr-02',
      label: 'Oficina',
      fullName: 'Carlos Mendoza Ruiz (Trabajo)',
      street: 'Insurgentes Sur 1602, Piso 8',
      city: 'Ciudad de México',
      state: 'CDMX',
      zipCode: '03900',
      country: 'México',
      isDefault: false,
    },
  ],
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // User auth state
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('azon_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shops_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved products', e);
      }
    }
    return PRODUCTS;
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Saved for Later
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('azon_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Default initial cart item for demo
    return [
      {
        product: PRODUCTS[0],
        quantity: 1,
        selectedColor: 'Negro Platino',
      },
    ];
  });

  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('azon_saved_for_later');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('azon_wishlist');
    return saved ? JSON.parse(saved) : ['prod-04', 'prod-10'];
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('azon_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(INITIAL_ORDERS[0]);

  // Stores
  const [stores, setStores] = useState<StoreLocation[]>(() => {
    const saved = localStorage.getItem('shops_stores');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved stores', e);
      }
    }
    return AZON_STORES;
  });
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(() => {
    const saved = localStorage.getItem('shops_stores');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed[0];
      } catch (e) {
        console.error(e);
      }
    }
    return AZON_STORES[0];
  });
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);

  // Categories
  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    const saved = localStorage.getItem('shops_categories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved categories', e);
      }
    }
    return CATEGORIES;
  });

  // Hero Banners & Promotions
  const [heroBanners, setHeroBanners] = useState<HeroBannerItem[]>(() => {
    const saved = localStorage.getItem('azon_hero_banners_v1');
    if (saved !== null) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.error('Error loading hero banners', e);
      }
    }
    return INITIAL_HERO_BANNERS;
  });

  const [promoBanners, setPromoBanners] = useState<PromoCardBannerItem[]>(() => {
    const saved = localStorage.getItem('azon_promo_banners_v1');
    if (saved !== null) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.error('Error loading promo banners', e);
      }
    }
    return INITIAL_PROMO_BANNERS;
  });

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [onlyPrime, setOnlyPrime] = useState(false);
  const [onlyStorePickup, setOnlyStorePickup] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating' | 'best_seller'>('featured');

  // Navigation
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'cart' | 'orders' | 'tracking' | 'stores' | 'account' | 'deals' | 'admin'>('home');
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('shops_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('azon_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('azon_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('azon_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('azon_saved_for_later', JSON.stringify(savedForLater));
  }, [savedForLater]);

  useEffect(() => {
    localStorage.setItem('azon_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('azon_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('shops_stores', JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    localStorage.setItem('shops_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('azon_hero_banners_v1', JSON.stringify(heroBanners));
  }, [heroBanners]);

  useEffect(() => {
    localStorage.setItem('azon_promo_banners_v1', JSON.stringify(promoBanners));
  }, [promoBanners]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (
    text: string, 
    type: ToastType = 'success', 
    options?: Partial<Omit<ToastMessage, 'id' | 'text' | 'type'>>
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = options?.duration ?? 4200;
    const newToast: ToastMessage = {
      id,
      text,
      type,
      createdAt: Date.now(),
      duration,
      ...options,
    };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const showCartToast = (product: Product, quantity = 1, selectedColor?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = 5000;
    const newToast: ToastMessage = {
      id,
      type: 'cart',
      title: '¡Agregado al carrito de compras!',
      text: product.title,
      image: product.images[0],
      price: product.price,
      quantity,
      badge: quantity > 1 ? `+${quantity} unidades` : '+1 unidad',
      actionLabel: 'Ver Carrito',
      onAction: () => {
        setActiveTab('cart');
        setSelectedProduct(null);
      },
      duration,
      createdAt: Date.now(),
    };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const showOrderToast = (order: Order) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = 6500;
    const newToast: ToastMessage = {
      id,
      type: 'order',
      title: '¡Pedido Confirmado con Éxito!',
      text: `Tu orden #${order.trackingNumber} fue generada y ya está en preparación.`,
      trackingNumber: order.trackingNumber,
      price: order.total,
      badge: order.deliveryType === 'store_pickup' ? 'Retiro en Sucursal' : 'Envío Express Prioritario',
      actionLabel: 'Rastrear en Vivo',
      onAction: () => {
        setActiveTrackingOrder(order);
        setActiveTab('tracking');
        setIsCheckoutModalOpen(false);
      },
      duration,
      createdAt: Date.now(),
    };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const login = (email: string, password?: string, name?: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();

    // Check dedicated Administrator Account
    if (normalizedEmail === 'shopscristal8@gmail.com') {
      if (password && password !== 'Morales70') {
        showToast('Contraseña incorrecta para la cuenta de administración. Verifica tu contraseña.', 'error');
        return false;
      }

      const adminUser: User = {
        id: 'user-admin-cristal',
        name: name || 'Administración shopsespress',
        email: 'shopscristal8@gmail.com',
        phone: '+52 55 8765 4321',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        primeMember: true,
        role: 'admin',
        isAdmin: true,
        defaultStoreId: selectedStore.id,
        addresses: DEFAULT_USER.addresses,
      };

      setUser(adminUser);
      setIsAuthModalOpen(false);
      showToast('¡Sesión iniciada con éxito como Administrador (shopscristal8@gmail.com)!', 'success');
      return true;
    }

    const existing = localStorage.getItem(`azon_user_${normalizedEmail}`);
    if (existing) {
      setUser(JSON.parse(existing));
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: name || email.split('@')[0] || 'Cliente shopsespress',
        email: normalizedEmail,
        phone: '+52 55 9876 5432',
        primeMember: true,
        role: 'customer',
        isAdmin: false,
        defaultStoreId: selectedStore.id,
        addresses: DEFAULT_USER.addresses,
      };
      setUser(newUser);
    }
    setIsAuthModalOpen(false);
    showToast(`¡Bienvenido de nuevo, ${name || email}!`, 'success');
    return true;
  };

  const register = (name: string, email: string, phone: string, storeId?: string) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone: phone || '+52 55 0000 0000',
      primeMember: true,
      defaultStoreId: storeId || selectedStore.id,
      addresses: [
        {
          id: `addr-${Date.now()}`,
          label: 'Principal',
          fullName: name,
          street: 'Av. Paseo de la Reforma 222',
          city: 'Ciudad de México',
          state: 'CDMX',
          zipCode: '06600',
          country: 'México',
          isDefault: true,
        },
      ],
    };
    setUser(newUser);
    localStorage.setItem(`shops_user_${email}`, JSON.stringify(newUser));
    setIsAuthModalOpen(false);
    showToast(`¡Cuenta creada con éxito! Bienvenido a shopsespress, ${name}.`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Has cerrado sesión correctamente.', 'info');
  };

  const addToCart = (product: Product, quantity = 1, selectedColor?: string, selectedSize?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id && item.selectedColor === selectedColor && item.selectedSize === selectedSize);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedColor, selectedSize }];
    });
    showCartToast(product, quantity, selectedColor);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Producto eliminado del carrito.', 'info');
  };

  const saveForLaterItem = (productId: string) => {
    const item = cart.find((i) => i.product.id === productId);
    if (item) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      setSavedForLater((prev) => [...prev, item]);
      showToast('Guardado para comprar después.', 'info');
    }
  };

  const moveToCartItem = (productId: string) => {
    const item = savedForLater.find((i) => i.product.id === productId);
    if (item) {
      setSavedForLater((prev) => prev.filter((i) => i.product.id !== productId));
      setCart((prev) => [...prev, item]);
      showToast('Movido al carrito de compras.', 'success');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Eliminado de tu lista de deseos.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Guardado en tu lista de deseos ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const createOrder = (orderData: Partial<Order>): Order => {
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const trackingNumber = `SHP-${randomSuffix}-MX`;
    const pickupPin = Math.floor(1000 + Math.random() * 9000).toString();
    const pickupCode = `SHOPS-PICK-${Math.floor(1000 + Math.random() * 9000)}`;

    const deliveryType = orderData.deliveryType || 'store_pickup';
    const store = orderData.pickupStore || selectedStore;

    const initialSteps = [
      {
        status: 'confirmed' as TrackingStatus,
        title: 'Pedido Confirmado',
        description: 'Pago aprobado y orden registrada en el sistema shopsespress.',
        location: 'Servidor shopsespress México',
        timestamp: 'Hace un momento',
        completed: true,
        current: false,
      },
      {
        status: 'preparing' as TrackingStatus,
        title: 'Preparando en Almacén Central',
        description: 'El equipo logístico está recolectando y empacando tus artículos.',
        location: 'CEDIS Cuautitlán shopsespress',
        timestamp: 'En proceso',
        completed: false,
        current: true,
      },
      {
        status: 'in_transit' as TrackingStatus,
        title: 'En Tránsito Interurbano',
        description: 'En camino hacia la estación de clasificación local.',
        location: 'Ruta Logística',
        timestamp: 'Pendiente',
        completed: false,
        current: false,
      },
      {
        status: 'out_for_delivery' as TrackingStatus,
        title: deliveryType === 'store_pickup' ? 'En Camino a la Tienda de Destino' : 'En Reparto a Domicilio',
        description: deliveryType === 'store_pickup' 
          ? `La unidad de reparto se dirige a la sucursal: ${store.name}.`
          : 'El mensajero va en camino a tu domicilio.',
        location: deliveryType === 'store_pickup' ? store.zone : 'Zona local',
        timestamp: 'Pendiente',
        completed: false,
        current: false,
      },
      {
        status: 'ready_for_store_pickup' as TrackingStatus,
        title: deliveryType === 'store_pickup' ? '¡Llegó a la Tienda! Listo para Retirar' : 'En Destino',
        description: deliveryType === 'store_pickup'
          ? `Tu paquete llegó a ${store.name}. Puedes retirarlo en el ${store.pickupCounter} o casillero ${store.lockerName || 'Inteligente'}.`
          : 'Llegando a la puerta.',
        location: deliveryType === 'store_pickup' ? store.address : 'Tu domicilio',
        timestamp: 'Pendiente',
        completed: false,
        current: false,
      },
      {
        status: 'delivered' as TrackingStatus,
        title: 'Entregado / Retirado',
        description: 'Paquete retirado con éxito.',
        location: deliveryType === 'store_pickup' ? store.name : 'Tu domicilio',
        timestamp: 'Pendiente',
        completed: false,
        current: false,
      },
    ];

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      trackingNumber,
      date: 'Hoy, 17 de agosto de 2026',
      items: orderData.items || cart.map((i) => ({
        productId: i.product.id,
        title: i.product.title,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.images[0],
        selectedColor: i.selectedColor,
      })),
      subtotal: orderData.subtotal || cartSubtotal,
      shippingCost: orderData.shippingCost || 0,
      tax: orderData.tax || Number((cartSubtotal * 0.16).toFixed(2)),
      discount: orderData.discount || 0,
      total: orderData.total || Number((cartSubtotal * 1.16).toFixed(2)),
      deliveryType,
      shippingAddress: orderData.shippingAddress,
      pickupStore: store,
      paymentMethod: orderData.paymentMethod || {
        type: 'credit_card',
        last4: '4242',
        brand: 'Visa Signature',
      },
      currentStatus: 'preparing',
      trackingSteps: initialSteps,
      estimatedDeliveryDate: deliveryType === 'store_pickup' ? 'Hoy en 2 horas' : 'Mañana antes de las 18:00 hrs',
      pickupCode,
      pickupPin,
      pickupQrCode: `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${pickupCode}-${store.code}`,
      carrier: 'shopsespress Express Logistics',
      notes: deliveryType === 'store_pickup'
        ? `Recogida seleccionada en ${store.name}. Recibirás un aviso cuando esté en el mostrador.`
        : 'Entrega estándar con firma electrónica.',
      customerId: user?.id || 'user-guest',
      customerName: user?.name || orderData.shippingAddress?.fullName || 'Cliente shopsespress',
      customerEmail: user?.email || 'cliente@shopsespress.com',
      customerPhone: user?.phone || '+52 55 0000 0000',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);
    clearCart();
    showOrderToast(newOrder);
    return newOrder;
  };

  const advanceOrderTracking = (orderId: string) => {
    const statusSequence: TrackingStatus[] = [
      'confirmed',
      'preparing',
      'in_transit',
      'out_for_delivery',
      'ready_for_store_pickup',
      'delivered',
    ];

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;

        const currentIndex = statusSequence.indexOf(ord.currentStatus);
        if (currentIndex < statusSequence.length - 1) {
          const nextStatus = statusSequence[currentIndex + 1];
          
          const updatedSteps = ord.trackingSteps.map((step, idx) => {
            const stepIdx = statusSequence.indexOf(step.status);
            const nextIdx = statusSequence.indexOf(nextStatus);
            
            if (stepIdx < nextIdx) {
              return {
                ...step,
                completed: true,
                current: false,
                timestamp: step.timestamp === 'Pendiente' || step.timestamp === 'En proceso' ? 'Completado hace unos momentos' : step.timestamp,
              };
            } else if (stepIdx === nextIdx) {
              return {
                ...step,
                completed: nextStatus === 'ready_for_store_pickup' || nextStatus === 'delivered',
                current: true,
                timestamp: 'En curso / Actualizado ahora',
              };
            } else {
              return { ...step, completed: false, current: false };
            }
          });

          const updatedOrder: Order = {
            ...ord,
            currentStatus: nextStatus,
            trackingSteps: updatedSteps,
            notes: nextStatus === 'ready_for_store_pickup'
              ? `¡Tu paquete ya llegó a ${ord.pickupStore?.name || 'la tienda'}! Presenta el código QR o PIN ${ord.pickupPin} para retirar.`
              : nextStatus === 'delivered'
              ? 'Paquete entregado y retirado con éxito. ¡Gracias por comprar en shopsespress!'
              : ord.notes,
          };

          if (activeTrackingOrder?.id === orderId) {
            setActiveTrackingOrder(updatedOrder);
          }

          showToast(`📦 Rastreo actualizado: ${updatedSteps.find(s => s.status === nextStatus)?.title}`, 'info');
          return updatedOrder;
        }
        return ord;
      })
    );
  };

  const resetOrderTracking = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const resetSteps = ord.trackingSteps.map((step, idx) => ({
          ...step,
          completed: idx === 0,
          current: idx === 1,
          timestamp: idx === 0 ? '17 Ago 2026, 09:00 hrs' : 'En proceso',
        }));
        const resetOrd = {
          ...ord,
          currentStatus: 'preparing' as TrackingStatus,
          trackingSteps: resetSteps,
        };
        if (activeTrackingOrder?.id === orderId) {
          setActiveTrackingOrder(resetOrd);
        }
        showToast('Simulador de rastreo reiniciado a preparación en almacén.', 'info');
        return resetOrd;
      })
    );
  };

  const updateOrderStatus = (orderId: string, status: TrackingStatus) => {
    const statusTitles: Record<TrackingStatus, string> = {
      confirmed: 'Confirmado',
      preparing: 'En Preparación',
      in_transit: 'En Tránsito',
      out_for_delivery: 'En Reparto Express',
      ready_for_store_pickup: 'Listo para Retiro en Tienda',
      delivered: 'Entregado / Finalizado',
    };

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const updatedSteps = ord.trackingSteps.map((step) => ({
          ...step,
          completed: step.status === status || ord.trackingSteps.findIndex(s => s.status === s.status) <= ord.trackingSteps.findIndex(s => s.status === status),
          current: step.status === status,
        }));
        const updatedOrd: Order = {
          ...ord,
          currentStatus: status,
          trackingSteps: updatedSteps,
          notes: status === 'ready_for_store_pickup'
            ? `Listo en casillero/mostrador de ${ord.pickupStore?.name || 'la tienda'}. PIN: ${ord.pickupPin || '4921'}`
            : status === 'delivered'
            ? 'Pedido entregado y completado exitosamente.'
            : ord.notes,
        };
        if (activeTrackingOrder?.id === orderId) {
          setActiveTrackingOrder(updatedOrd);
        }
        return updatedOrd;
      })
    );
    showToast(`Estado del pedido actualizado a "${statusTitles[status]}".`, 'success');
  };

  const addProduct = (productData: Omit<Product, 'id' | 'reviews'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      reviews: [],
      rating: 5.0,
      reviewCount: 1,
      inStock: (productData.stockCount ?? 1) > 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Producto "${newProduct.title}" agregado al catálogo con éxito.`, 'success');
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, ...updates };
        if (updates.stockCount !== undefined) {
          updated.inStock = updates.stockCount > 0;
        }
        return updated;
      })
    );
    showToast('Producto actualizado correctamente en el inventario.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Producto eliminado del catálogo.', 'info');
  };

  const updateProductStock = (id: string, newStock: number) => {
    const stockCount = Math.max(0, newStock);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              stockCount,
              inStock: stockCount > 0,
            }
          : p
      )
    );
    showToast(`Stock actualizado a ${stockCount} unidades.`, 'success');
  };

  const resetInventoryToDefault = () => {
    setProducts(PRODUCTS);
    localStorage.removeItem('shops_products');
    showToast('Inventario restaurado al catálogo original con éxito.', 'info');
  };

  const updateStore = (storeId: string, updates: Partial<StoreLocation>) => {
    setStores((prev) =>
      prev.map((s) => {
        if (s.id !== storeId) return s;
        const updated = { ...s, ...updates };
        if (selectedStore.id === storeId) {
          setSelectedStore(updated);
        }
        return updated;
      })
    );
    showToast('Dirección y datos de la sucursal actualizados exitosamente.', 'success');
  };

  const resetStoresToDefault = () => {
    setStores(AZON_STORES);
    setSelectedStore(AZON_STORES[0]);
    localStorage.removeItem('shops_stores');
    showToast('Sucursales y direcciones restauradas a los valores de fábrica.', 'info');
  };

  const updateCategory = (categoryId: string, updates: Partial<CategoryItem>) => {
    let oldCategory: CategoryItem | undefined;
    setCategories((prev) =>
      prev.map((c) => {
        if (c.id === categoryId) {
          oldCategory = c;
          return { ...c, ...updates };
        }
        return c;
      })
    );

    // If category name is updated, also update products associated with this category
    if (updates.name && oldCategory && oldCategory.slug !== 'todos') {
      const oldName = oldCategory.name;
      const newName = updates.name.trim();
      const targetSlug = oldCategory.slug;
      setProducts((prev) =>
        prev.map((p) => {
          if (p.categorySlug === targetSlug || p.category === oldName) {
            return { ...p, category: newName };
          }
          return p;
        })
      );
    }
    showToast(`Nombre de categoría actualizado con éxito.`, 'success');
  };

  const updateCategoryName = (categoryId: string, newName: string) => {
    if (!newName.trim()) return;
    updateCategory(categoryId, { name: newName.trim() });
  };

  const resetCategoriesToDefault = () => {
    setCategories(CATEGORIES);
    localStorage.removeItem('shops_categories');
    showToast('Categorías restablecidas a los nombres predeterminados.', 'info');
  };

  // Hero Banners Management
  const addHeroBanner = (bannerData: Omit<HeroBannerItem, 'id'>): HeroBannerItem => {
    const newBanner: HeroBannerItem = {
      ...bannerData,
      id: `banner-${Date.now()}`,
      order: heroBanners.length + 1,
      active: bannerData.active ?? true,
    };
    setHeroBanners((prev) => [...prev, newBanner]);
    showToast(`Banner "${newBanner.title}" creado exitosamente.`, 'success');
    return newBanner;
  };

  const updateHeroBanner = (id: string, updates: Partial<HeroBannerItem>) => {
    setHeroBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
    );
    showToast('Carrete promocional actualizado correctamente.', 'success');
  };

  const deleteHeroBanner = (id: string) => {
    setHeroBanners((prev) => prev.filter((b) => b.id !== id));
    showToast('Banner eliminado del carrete.', 'info');
  };

  const moveHeroBanner = (id: string, direction: 'up' | 'down') => {
    setHeroBanners((prev) => {
      const index = prev.findIndex((b) => b.id === id);
      if (index < 0) return prev;
      if (direction === 'up' && index === 0) return prev;
      if (direction === 'down' && index === prev.length - 1) return prev;

      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;

      // re-index orders
      return copy.map((item, idx) => ({ ...item, order: idx + 1 }));
    });
    showToast('Orden del carrete reordenado.', 'info');
  };

  const toggleHeroBannerActive = (id: string) => {
    setHeroBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
  };

  const resetHeroBannersToDefault = () => {
    setHeroBanners(INITIAL_HERO_BANNERS);
    localStorage.removeItem('azon_hero_banners_v1');
    showToast('Carretes principales restaurados a los valores originales.', 'info');
  };

  const clearAllHeroBanners = () => {
    setHeroBanners([]);
    showToast('Se han eliminado todos los banners del carrete.', 'info');
  };

  // Promo Cards Management
  const addPromoBanner = (promoData: Omit<PromoCardBannerItem, 'id'>): PromoCardBannerItem => {
    const newPromo: PromoCardBannerItem = {
      ...promoData,
      id: `promo-${Date.now()}`,
      order: promoBanners.length + 1,
      active: promoData.active ?? true,
    };
    setPromoBanners((prev) => [...prev, newPromo]);
    showToast(`Tarjeta de promoción "${newPromo.title}" creada con éxito.`, 'success');
    return newPromo;
  };

  const updatePromoBanner = (id: string, updates: Partial<PromoCardBannerItem>) => {
    setPromoBanners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast('Tarjeta promocional actualizada.', 'success');
  };

  const deletePromoBanner = (id: string) => {
    setPromoBanners((prev) => prev.filter((p) => p.id !== id));
    showToast('Tarjeta de promoción eliminada.', 'info');
  };

  const togglePromoBannerActive = (id: string) => {
    setPromoBanners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const resetPromoBannersToDefault = () => {
    setPromoBanners(INITIAL_PROMO_BANNERS);
    localStorage.removeItem('azon_promo_banners_v1');
    showToast('Banners promocionales restaurados por defecto.', 'info');
  };

  const isAdminUser = Boolean(
    user && 
    user.email?.trim().toLowerCase() === 'shopscristal8@gmail.com' && 
    (user.role === 'admin' || user.isAdmin)
  );

  return (
    <StoreContext.Provider
      value={{
        user,
        setUser,
        isAdminUser,
        login,
        register,
        logout,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        products,
        selectedProduct,
        setSelectedProduct,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductStock,
        resetInventoryToDefault,
        categories,
        updateCategory,
        updateCategoryName,
        resetCategoriesToDefault,
        heroBanners,
        addHeroBanner,
        updateHeroBanner,
        deleteHeroBanner,
        moveHeroBanner,
        toggleHeroBannerActive,
        resetHeroBannersToDefault,
        clearAllHeroBanners,
        promoBanners,
        addPromoBanner,
        updatePromoBanner,
        deletePromoBanner,
        togglePromoBannerActive,
        resetPromoBannersToDefault,
        cart,
        savedForLater,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        saveForLater: saveForLaterItem,
        moveToCart: moveToCartItem,
        clearCart,
        cartCount,
        cartSubtotal,
        wishlist,
        toggleWishlist,
        orders,
        activeTrackingOrder,
        setActiveTrackingOrder,
        createOrder,
        advanceOrderTracking,
        resetOrderTracking,
        updateOrderStatus,
        stores,
        selectedStore,
        setSelectedStore,
        updateStore,
        resetStoresToDefault,
        isStoreModalOpen,
        setIsStoreModalOpen,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedPriceRange,
        setSelectedPriceRange,
        minRating,
        setMinRating,
        onlyPrime,
        setOnlyPrime,
        onlyStorePickup,
        setOnlyStorePickup,
        sortBy,
        setSortBy,
        activeTab,
        setActiveTab,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        toasts,
        showToast,
        showCartToast,
        showOrderToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
