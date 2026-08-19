import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order, TrackingStatus, StoreLocation, CategoryItem } from '../types';
import { AdminBannersManager } from './AdminBannersManager';
import { AdminCustomerQrScanner } from './AdminCustomerQrScanner';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  CheckCircle2, 
  Store, 
  Truck, 
  Clock, 
  Filter, 
  RotateCcw, 
  ArrowUpRight, 
  X, 
  Save, 
  Eye, 
  ShieldCheck, 
  SlidersHorizontal,
  Layers,
  Sparkles,
  RefreshCw,
  Box,
  MapPin,
  ChevronRight,
  Check,
  Phone,
  Building2,
  Navigation,
  Tag,
  FolderEdit,
  Bookmark,
  Sliders,
  Lock,
  ShieldAlert,
  ArrowLeft,
  Mail,
  EyeOff,
  KeyRound,
  QrCode
} from 'lucide-react';

interface StoreFormData {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  zone: string;
  hours: string;
  phone: string;
  hasLockers: boolean;
  lockerName: string;
  pickupCounter: string;
  availableForPickupToday: boolean;
}

const INITIAL_STORE_FORM: StoreFormData = {
  id: '',
  name: '',
  code: '',
  address: '',
  city: '',
  zone: '',
  hours: '',
  phone: '',
  hasLockers: true,
  lockerName: '',
  pickupCounter: '',
  availableForPickupToday: true,
};

interface ProductFormData {
  title: string;
  brand: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  stockCount: number;
  isPrime: boolean;
  isBestSeller: boolean;
  isAmazonChoice: boolean;
  availableForStorePickup: boolean;
  estimatedPickupHours: number;
  images: string;
  description: string;
  features: string;
}

const INITIAL_FORM_DATA: ProductFormData = {
  title: '',
  brand: 'shopsespress',
  category: 'Electrónica y Audio',
  categorySlug: 'electronica',
  price: 999,
  originalPrice: 1299,
  discountPercent: 23,
  stockCount: 25,
  isPrime: true,
  isBestSeller: false,
  isAmazonChoice: true,
  availableForStorePickup: true,
  estimatedPickupHours: 2,
  images: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  description: 'Producto de alta fidelidad y rendimiento garantizado.',
  features: 'Conectividad inalámbrica avanzada\nBatería de larga duración\nDiseño ergonómico premium\nGarantía de 1 año',
};

export const AdminDashboardView: React.FC = () => {
  const { 
    user,
    isAdminUser,
    login,
    setIsAuthModalOpen,
    setAuthModalMode,
    products, 
    orders, 
    stores, 
    updateStore,
    resetStoresToDefault,
    categories,
    updateCategoryName,
    updateCategory,
    resetCategoriesToDefault,
    heroBanners,
    promoBanners,
    addProduct, 
    updateProduct, 
    deleteProduct, 
    updateProductStock, 
    resetInventoryToDefault,
    updateOrderStatus,
    setSelectedProduct,
    setActiveTab
  } = useStore();

  // Admin access control state
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminAuthError(null);
    const success = login('shopscristal8@gmail.com', adminPasswordInput, 'Administración shopsespress');
    if (!success) {
      setAdminAuthError('Contraseña incorrecta. Por favor ingresa la clave de administrador autorizada.');
    } else {
      setAdminPasswordInput('');
    }
  };

  const [activeAdminSection, setActiveAdminSection] = useState<'overview' | 'inventory' | 'orders' | 'stores' | 'categories' | 'banners' | 'qr_scanner'>('overview');
  
  // Product Search & Filtering
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all');

  // Order Search & Filtering
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [orderDeliveryFilter, setOrderDeliveryFilter] = useState<string>('all');

  // Stores Search & Modal
  const [storeSearch, setStoreSearch] = useState('');
  const [isStoreEditModalOpen, setIsStoreEditModalOpen] = useState(false);
  const [storeFormData, setStoreFormData] = useState<StoreFormData>(INITIAL_STORE_FORM);

  // Category Management State
  const [categorySearch, setCategorySearch] = useState('');
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedCategoryForModal, setSelectedCategoryForModal] = useState<CategoryItem | null>(null);
  const [categoryNameInput, setCategoryNameInput] = useState('');
  const [inlineEditCatId, setInlineEditCatId] = useState<string | null>(null);
  const [inlineCatName, setInlineCatName] = useState<string>('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(INITIAL_FORM_DATA);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [quickStockValue, setQuickStockValue] = useState<Record<string, number>>({});

  // Quick Analytics Calculations
  const metrics = useMemo(() => {
    const totalSales = orders.reduce((sum, ord) => sum + ord.total, 0);
    const totalOrders = orders.length;
    const avgTicket = totalOrders > 0 ? totalSales / totalOrders : 0;
    const totalItemsInInventory = products.reduce((sum, p) => sum + p.stockCount, 0);
    const lowStockCount = products.filter(p => p.stockCount > 0 && p.stockCount <= 10).length;
    const outOfStockCount = products.filter(p => p.stockCount === 0).length;
    const storePickupOrders = orders.filter(o => o.deliveryType === 'store_pickup').length;
    const homeDeliveryOrders = orders.filter(o => o.deliveryType === 'home_delivery').length;

    // Status counts
    const pendingOrders = orders.filter(o => o.currentStatus === 'confirmed' || o.currentStatus === 'preparing').length;
    const inTransitOrders = orders.filter(o => o.currentStatus === 'in_transit' || o.currentStatus === 'out_for_delivery').length;
    const readyForPickupOrders = orders.filter(o => o.currentStatus === 'ready_for_store_pickup').length;
    const completedOrders = orders.filter(o => o.currentStatus === 'delivered').length;

    return {
      totalSales,
      totalOrders,
      avgTicket,
      totalItemsInInventory,
      lowStockCount,
      outOfStockCount,
      storePickupOrders,
      homeDeliveryOrders,
      pendingOrders,
      inTransitOrders,
      readyForPickupOrders,
      completedOrders,
    };
  }, [orders, products]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(productSearch.toLowerCase()) || 
                            p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
                            p.category.toLowerCase().includes(productSearch.toLowerCase());
      
      const matchesCat = selectedCategoryFilter === 'all' || p.categorySlug === selectedCategoryFilter;
      
      let matchesStock = true;
      if (stockFilter === 'in_stock') matchesStock = p.stockCount > 10;
      if (stockFilter === 'low_stock') matchesStock = p.stockCount > 0 && p.stockCount <= 10;
      if (stockFilter === 'out_of_stock') matchesStock = p.stockCount === 0;

      return matchesSearch && matchesCat && matchesStock;
    });
  }, [products, productSearch, selectedCategoryFilter, stockFilter]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch = o.trackingNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
                            (o.shippingAddress?.fullName || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
                            o.items.some(i => i.title.toLowerCase().includes(orderSearch.toLowerCase()));
      
      const matchesStatus = orderStatusFilter === 'all' || o.currentStatus === orderStatusFilter;
      const matchesDelivery = orderDeliveryFilter === 'all' || o.deliveryType === orderDeliveryFilter;

      return matchesSearch && matchesStatus && matchesDelivery;
    });
  }, [orders, orderSearch, orderStatusFilter, orderDeliveryFilter]);

  // Handlers for Add/Edit Modal
  const handleOpenAddModal = () => {
    setEditingProductId(null);
    setFormData(INITIAL_FORM_DATA);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProductId(product.id);
    setFormData({
      title: product.title,
      brand: product.brand,
      category: product.category,
      categorySlug: product.categorySlug,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      discountPercent: product.discountPercent || 0,
      stockCount: product.stockCount,
      isPrime: product.isPrime,
      isBestSeller: product.isBestSeller || false,
      isAmazonChoice: product.isAmazonChoice || false,
      availableForStorePickup: product.availableForStorePickup,
      estimatedPickupHours: product.estimatedPickupHours || 2,
      images: product.images.join('\n'),
      description: product.description,
      features: product.features.join('\n'),
    });
    setIsAddModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const imageList = formData.images
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const featureList = formData.features
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const selectedCategoryObj = categories.find(c => c.slug === formData.categorySlug) || categories[1];

    const productPayload = {
      title: formData.title,
      brand: formData.brand,
      category: selectedCategoryObj.name,
      categorySlug: formData.categorySlug,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      discountPercent: formData.discountPercent ? Number(formData.discountPercent) : undefined,
      stockCount: Number(formData.stockCount),
      inStock: Number(formData.stockCount) > 0,
      isPrime: formData.isPrime,
      isBestSeller: formData.isBestSeller,
      isAmazonChoice: formData.isAmazonChoice,
      availableForStorePickup: formData.availableForStorePickup,
      estimatedPickupHours: Number(formData.estimatedPickupHours),
      images: imageList.length > 0 ? imageList : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
      description: formData.description,
      features: featureList.length > 0 ? featureList : ['Calidad garantizada shopsespress', 'Envío express y retiro en sucursal'],
      specifications: {
        'Marca': formData.brand,
        'Categoría': selectedCategoryObj.name,
        'Garantía': '12 meses con shopsespress',
        'Estado': 'Nuevo en empaque original',
      },
    };

    if (editingProductId) {
      updateProduct(editingProductId, productPayload);
    } else {
      addProduct(productPayload);
    }

    setIsAddModalOpen(false);
  };

  const handleInlineStockChange = (productId: string, newStock: number) => {
    updateProductStock(productId, newStock);
    setQuickStockValue(prev => ({ ...prev, [productId]: newStock }));
  };

  // Category product counts
  const categoryProductCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1;
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filtered Categories
  const filteredCategories = useMemo(() => {
    return categories.filter((c) => {
      if (c.slug === 'todos') return false;
      const q = categorySearch.toLowerCase().trim();
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.subcategories.some(sub => sub.toLowerCase().includes(q))
      );
    });
  }, [categories, categorySearch]);

  const handleOpenCategoryEditModal = (cat: CategoryItem) => {
    setSelectedCategoryForModal(cat);
    setCategoryNameInput(cat.name);
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategoryModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategoryForModal && categoryNameInput.trim()) {
      updateCategoryName(selectedCategoryForModal.id, categoryNameInput.trim());
      setIsCategoryModalOpen(false);
      setSelectedCategoryForModal(null);
    }
  };

  const handleStartInlineCategoryEdit = (cat: CategoryItem) => {
    setInlineEditCatId(cat.id);
    setInlineCatName(cat.name);
  };

  const handleSaveInlineCategory = (catId: string) => {
    if (inlineCatName.trim()) {
      updateCategoryName(catId, inlineCatName.trim());
    }
    setInlineEditCatId(null);
  };

  // Filtered Stores
  const filteredStores = useMemo(() => {
    return stores.filter((s) => {
      const q = storeSearch.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q)
      );
    });
  }, [stores, storeSearch]);

  const handleOpenEditStore = (store: StoreLocation) => {
    setStoreFormData({
      id: store.id,
      name: store.name,
      code: store.code,
      address: store.address,
      city: store.city,
      zone: store.zone,
      hours: store.hours,
      phone: store.phone,
      hasLockers: store.hasLockers,
      lockerName: store.lockerName || '',
      pickupCounter: store.pickupCounter,
      availableForPickupToday: store.availableForPickupToday,
    });
    setIsStoreEditModalOpen(true);
  };

  const handleSaveStore = (e: React.FormEvent) => {
    e.preventDefault();
    updateStore(storeFormData.id, {
      name: storeFormData.name,
      address: storeFormData.address,
      city: storeFormData.city,
      zone: storeFormData.zone,
      hours: storeFormData.hours,
      phone: storeFormData.phone,
      hasLockers: storeFormData.hasLockers,
      lockerName: storeFormData.hasLockers ? (storeFormData.lockerName || 'Casillero shopsLocker Inteligente') : undefined,
      pickupCounter: storeFormData.pickupCounter,
      availableForPickupToday: storeFormData.availableForPickupToday,
    });
    setIsStoreEditModalOpen(false);
  };

  // ISOLATION SECURITY GUARD: If user is not the administrator, block dashboard access
  if (!isAdminUser) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-950 via-[#1c1d2e] to-[#131921] p-6 text-white text-center">
            <div className="w-16 h-16 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center mx-auto mb-3 text-[#ffd814] shadow-lg">
              <Lock className="w-8 h-8" />
            </div>
            <span className="bg-purple-800 text-purple-200 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Zona de Seguridad Exclusiva
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-2">
              Acceso Restringido al Panel de Administración
            </h2>
            <p className="text-xs text-purple-200 mt-1 max-w-md mx-auto">
              Este módulo de gestión, inventario, balance y pedidos está reservado exclusivamente para la cuenta de administración oficial.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Autenticación de Administrador Requerida</span>
              </div>
              <p className="text-amber-800 leading-relaxed">
                La cuenta <strong>shopscristal8@gmail.com</strong> es la única autorizada para modificar inventario, gestionar pedidos de clientes, editar sucursales y personalizar banners publicitarios.
              </p>
            </div>

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Cuenta de Administración Autorizada:
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    readOnly
                    value="shopscristal8@gmail.com"
                    className="w-full pl-9 pr-3 py-2 bg-gray-100 border border-gray-300 rounded-xl text-xs font-bold text-gray-800 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Contraseña de Administrador:
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showAdminPassword ? 'text' : 'password'}
                    placeholder="Ingresa la contraseña de administrador"
                    value={adminPasswordInput}
                    onChange={(e) => {
                      setAdminPasswordInput(e.target.value);
                      if (adminAuthError) setAdminAuthError(null);
                    }}
                    className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword(!showAdminPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {adminAuthError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                  {adminAuthError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-98 text-gray-950 font-black py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Desbloquear y Acceder al Panel</span>
              </button>
            </form>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => setActiveTab('home')}
                className="text-xs font-bold text-gray-600 hover:text-gray-950 flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a la Tienda</span>
              </button>

              <span className="text-[11px] text-gray-400 font-medium">
                shopsespress Security Shield
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Admin Top Header Banner */}
      <div className="bg-[#131921] text-white rounded-2xl p-4 sm:p-6 shadow-md border border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#f3a847] text-gray-950 flex items-center justify-center font-black text-xl shadow-inner">
            <SlidersHorizontal className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Panel de Administración & Inventario
              </h1>
              <span className="bg-[#00a8e1] text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                Admin Pro
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400">
              Control de inventario, catálogo en vivo, balance de ventas y estado de pedidos.
            </p>
          </div>
        </div>

        {/* Action Buttons in Header */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            id="admin-add-product-btn"
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nuevo Producto</span>
          </button>

          <button
            id="admin-reset-catalog-btn"
            onClick={() => {
              if (window.confirm('¿Deseas restaurar el catálogo y stock a sus valores originales de demostración?')) {
                resetInventoryToDefault();
              }
            }}
            title="Restablecer catálogo a valores por defecto"
            className="flex items-center gap-1.5 bg-[#232f3e] hover:bg-gray-700 text-gray-200 font-semibold px-3 py-2 rounded-xl text-xs border border-gray-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restaurar Demo</span>
          </button>
        </div>
      </div>

      {/* Admin Account Status Card */}
      <div className="bg-gradient-to-r from-purple-950 via-[#1c1d2e] to-[#131921] border border-purple-800/40 rounded-2xl p-4 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-600/30 border border-purple-400/50 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-200">Sesión Administrativa Activa:</span>
              <span className="text-xs font-black text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/30">
                shopscristal8@gmail.com
              </span>
            </div>
            <p className="text-[11px] text-gray-300 mt-0.5">
              ✓ Autenticación verificada con privilegios completos de Administrador Principal.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Modo Edición Habilitado</span>
          </span>
        </div>
      </div>

      {/* Navigation Sub-Tabs for Admin Sections */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto no-scrollbar">
        <button
          id="admin-tab-overview"
          onClick={() => setActiveAdminSection('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'overview'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-[#f3a847]" />
          <span>Resumen de Ventas</span>
        </button>

        <button
          id="admin-tab-inventory"
          onClick={() => setActiveAdminSection('inventory')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'inventory'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Package className="w-4 h-4 text-emerald-400" />
          <span>Gestión de Inventario ({products.length})</span>
          {metrics.lowStockCount > 0 && (
            <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">
              {metrics.lowStockCount}
            </span>
          )}
        </button>

        <button
          id="admin-tab-orders"
          onClick={() => setActiveAdminSection('orders')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'orders'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4 text-blue-400" />
          <span>Ventas & Pedidos ({orders.length})</span>
          {metrics.pendingOrders > 0 && (
            <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">
              {metrics.pendingOrders}
            </span>
          )}
        </button>

        <button
          id="admin-tab-qr-scanner"
          onClick={() => setActiveAdminSection('qr_scanner')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'qr_scanner'
              ? 'bg-purple-900 text-[#ffd814] border border-amber-400/60 shadow-sm'
              : 'bg-purple-50 text-purple-900 hover:bg-purple-100 border border-purple-200'
          }`}
        >
          <QrCode className="w-4 h-4 text-purple-700" />
          <span>Escáner QR Clientes & Mostrador</span>
          <span className="bg-purple-200 text-purple-900 text-[10px] font-black px-1.5 py-0.2 rounded-full">
            Nuevo
          </span>
        </button>

        <button
          id="admin-tab-stores"
          onClick={() => setActiveAdminSection('stores')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'stores'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Store className="w-4 h-4 text-purple-400" />
          <span>Sucursales & Retiro ({stores.length})</span>
        </button>

        <button
          id="admin-tab-categories"
          onClick={() => setActiveAdminSection('categories')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'categories'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Tag className="w-4 h-4 text-pink-400" />
          <span>Categorías ({categories.filter(c => c.slug !== 'todos').length})</span>
        </button>

        <button
          id="admin-tab-banners"
          onClick={() => setActiveAdminSection('banners')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeAdminSection === 'banners'
              ? 'bg-[#232f3e] text-white shadow-sm'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Sliders className="w-4 h-4 text-[#ffd814]" />
          <span>Carretes & Promociones ({heroBanners.length})</span>
        </button>
      </div>

      {/* METRIC CARDS (Always visible or in overview) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Sales */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total de Ventas</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xl sm:text-2xl font-black text-gray-900">
              ${metrics.totalSales.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-600 font-medium">
              <TrendingUp className="w-3 h-3" />
              <span>{metrics.totalOrders} pedidos procesados</span>
            </div>
          </div>
        </div>

        {/* Total Inventory Items */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock Total</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Box className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xl sm:text-2xl font-black text-gray-900">
              {metrics.totalItemsInInventory.toLocaleString()} <span className="text-xs font-medium text-gray-500">uds.</span>
            </p>
            <p className="text-[11px] text-gray-500 mt-1">
              En {products.length} productos diferentes
            </p>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Alertas de Stock</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-xl sm:text-2xl font-black text-amber-600">
              {metrics.lowStockCount + metrics.outOfStockCount} <span className="text-xs font-medium text-gray-500">alertas</span>
            </p>
            <p className="text-[11px] text-gray-500 mt-1">
              {metrics.lowStockCount} por agotarse • {metrics.outOfStockCount} sin existencias
            </p>
          </div>
        </div>

        {/* Pickup vs Delivery */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Modalidad de Retiro</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Store className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-2">
            <div className="flex items-baseline gap-1 text-gray-900 font-bold text-lg">
              <span className="text-emerald-700">{metrics.storePickupOrders} en Tienda</span>
              <span className="text-gray-300 font-normal">/</span>
              <span className="text-blue-700 text-sm font-semibold">{metrics.homeDeliveryOrders} Domicilio</span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Ticket promedio: <strong>${metrics.avgTicket.toFixed(2)}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW TAB */}
      {activeAdminSection === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Breakdown & Recent Orders */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-bold text-gray-900 text-base">Desglose de Ventas por Estado de Pedido</h3>
                </div>
                <button
                  onClick={() => setActiveAdminSection('orders')}
                  className="text-xs text-[#007185] hover:underline font-semibold flex items-center gap-1"
                >
                  Ver todos los pedidos <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-blue-50/60 rounded-xl p-3.5 border border-blue-100">
                  <p className="text-xs text-blue-800 font-semibold">En Preparación</p>
                  <p className="text-xl font-black text-blue-900 mt-1">{metrics.pendingOrders}</p>
                  <p className="text-[10px] text-blue-600 mt-0.5">Pendientes de empaque</p>
                </div>
                <div className="bg-amber-50/60 rounded-xl p-3.5 border border-amber-100">
                  <p className="text-xs text-amber-800 font-semibold">En Tránsito</p>
                  <p className="text-xl font-black text-amber-900 mt-1">{metrics.inTransitOrders}</p>
                  <p className="text-[10px] text-amber-600 mt-0.5">En camino a destino/tienda</p>
                </div>
                <div className="bg-emerald-50/60 rounded-xl p-3.5 border border-emerald-100">
                  <p className="text-xs text-emerald-800 font-semibold">Listo en Sucursal</p>
                  <p className="text-xl font-black text-emerald-900 mt-1">{metrics.readyForPickupOrders}</p>
                  <p className="text-[10px] text-emerald-600 mt-0.5">Esperando al cliente</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-200">
                  <p className="text-xs text-gray-700 font-semibold">Entregados</p>
                  <p className="text-xl font-black text-gray-900 mt-1">{metrics.completedOrders}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Completados con éxito</p>
                </div>
              </div>

              {/* Recent Orders Mini Table */}
              <div className="mt-4">
                <p className="font-bold text-xs text-gray-700 uppercase tracking-wider mb-2.5">Últimas Transacciones</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-gray-500 font-semibold uppercase text-[10px] border-b border-gray-200">
                      <tr>
                        <th className="py-2 px-3">Pedido</th>
                        <th className="py-2 px-3">Cliente / Destino</th>
                        <th className="py-2 px-3">Tipo</th>
                        <th className="py-2 px-3">Monto</th>
                        <th className="py-2 px-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.slice(0, 5).map((ord) => (
                        <tr key={ord.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-2.5 px-3 font-bold text-gray-900">
                            #{ord.trackingNumber}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="font-medium text-gray-800 block">
                              {ord.shippingAddress?.fullName || 'Cliente shopsespress'}
                            </span>
                            <span className="text-[10px] text-gray-400 truncate max-w-[150px] block">
                              {ord.deliveryType === 'store_pickup' ? ord.pickupStore?.name : ord.shippingAddress?.city}
                            </span>
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              ord.deliveryType === 'store_pickup' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                            }`}>
                              {ord.deliveryType === 'store_pickup' ? <Store className="w-2.5 h-2.5" /> : <Truck className="w-2.5 h-2.5" />}
                              {ord.deliveryType === 'store_pickup' ? 'En Tienda' : 'Domicilio'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-bold text-gray-900">
                            ${ord.total.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              ord.currentStatus === 'delivered' ? 'bg-gray-100 text-gray-700' :
                              ord.currentStatus === 'ready_for_store_pickup' ? 'bg-emerald-100 text-emerald-800' :
                              ord.currentStatus === 'in_transit' ? 'bg-amber-100 text-amber-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {ord.currentStatus === 'delivered' ? 'Entregado' :
                               ord.currentStatus === 'ready_for_store_pickup' ? 'Listo en Tienda' :
                               ord.currentStatus === 'in_transit' ? 'En Tránsito' : 'Preparando'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions & Stock Alerts Sidebar */}
          <div className="space-y-6">
            {/* Stock Alert Box */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Productos con Stock Crítico</span>
                </div>
                <span className="text-xs bg-amber-100 text-amber-900 font-black px-2 py-0.5 rounded-full">
                  {metrics.lowStockCount + metrics.outOfStockCount}
                </span>
              </div>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {products
                  .filter((p) => p.stockCount <= 10)
                  .map((prod) => (
                    <div key={prod.id} className="flex items-center justify-between p-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100">
                      <div className="flex items-center gap-2.5 truncate">
                        <img src={prod.images[0]} alt={prod.title} className="w-9 h-9 object-contain bg-white rounded-lg p-0.5 border border-gray-200 shrink-0" />
                        <div className="truncate">
                          <p className="font-semibold text-xs text-gray-900 truncate max-w-[150px]">{prod.title}</p>
                          <span className={`text-[10px] font-bold ${prod.stockCount === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                            {prod.stockCount === 0 ? '¡Agotado! (0 uds.)' : `Quedan solo ${prod.stockCount} uds.`}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleInlineStockChange(prod.id, prod.stockCount + 20)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2 py-1 rounded-lg transition-colors"
                          title="Sumar +20 unidades de stock"
                        >
                          +20 uds
                        </button>
                      </div>
                    </div>
                  ))}

                {metrics.lowStockCount === 0 && metrics.outOfStockCount === 0 && (
                  <div className="p-4 text-center text-xs text-gray-400">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
                    ¡Todos los productos tienen niveles de inventario óptimos!
                  </div>
                )}
              </div>
            </div>

            {/* Quick Catalog Actions */}
            <div className="bg-gradient-to-br from-[#232f3e] to-[#131921] text-white rounded-2xl p-5 shadow-xs space-y-3">
              <h4 className="font-bold text-sm text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f3a847]" />
                Acciones de Gestión Rápida
              </h4>
              <p className="text-xs text-gray-300">
                Gestiona y actualiza los precios, descuentos y estados de inventario con un solo clic.
              </p>
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => setActiveAdminSection('inventory')}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-2 px-3 rounded-xl text-xs transition-colors flex items-center justify-between"
                >
                  <span>Abrir Tabla de Inventario</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveAdminSection('qr_scanner')}
                  className="w-full bg-purple-700 hover:bg-purple-800 text-amber-300 font-bold py-2 px-3 rounded-xl text-xs transition-colors flex items-center justify-between border border-amber-400/40 shadow-xs cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Escanear QR de Clientes & Productos</span>
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveAdminSection('orders')}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-3 rounded-xl text-xs transition-colors flex items-center justify-between border border-white/20 cursor-pointer"
                >
                  <span>Gestionar Estados de Entrega</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: INVENTORY MANAGEMENT TAB */}
      {activeAdminSection === 'inventory' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
          {/* Inventory Controls & Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar por título, marca o categoría..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
                />
              </div>

              {/* Category Dropdown */}
              <select
                value={selectedCategoryFilter}
                onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-xs rounded-xl px-2.5 py-2 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
              >
                <option value="all">Todas las categorías</option>
                {categories.filter(c => c.slug !== 'todos').map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>

              {/* Stock Filter Dropdown */}
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as any)}
                className="bg-gray-50 border border-gray-300 text-xs rounded-xl px-2.5 py-2 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
              >
                <option value="all">Todo el stock</option>
                <option value="in_stock">Stock disponible (&gt;10)</option>
                <option value="low_stock">Stock crítico (1-10)</option>
                <option value="out_of_stock">Agotados (0)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
              <span>{filteredProducts.length} productos listados</span>
              <button
                onClick={handleOpenAddModal}
                className="bg-[#232f3e] hover:bg-gray-800 text-white font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar Artículo</span>
              </button>
            </div>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 font-bold uppercase text-[10px] border-b border-gray-200">
                <tr>
                  <th className="py-3 px-3">Producto</th>
                  <th className="py-3 px-3">Categoría</th>
                  <th className="py-3 px-3">Precio Actual</th>
                  <th className="py-3 px-3">Descuento</th>
                  <th className="py-3 px-3">Stock & Disponibilidad</th>
                  <th className="py-3 px-3">Insignias</th>
                  <th className="py-3 px-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/80 transition-colors group">
                    
                    {/* Title and Image */}
                    <td className="py-3 px-3 max-w-[280px]">
                      <div className="flex items-center gap-3">
                        <img 
                          src={product.images[0]} 
                          alt={product.title} 
                          className="w-10 h-10 object-contain bg-white rounded-lg p-0.5 border border-gray-200 shrink-0" 
                        />
                        <div className="truncate">
                          <span className="text-[10px] font-bold uppercase text-gray-500 block">
                            {product.brand}
                          </span>
                          <p 
                            onClick={() => setSelectedProduct(product)}
                            className="font-semibold text-gray-900 truncate hover:text-[#c7511f] cursor-pointer"
                            title={product.title}
                          >
                            {product.title}
                          </p>
                          <span className="text-[10px] text-gray-400">ID: {product.id}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-3">
                      <span className="bg-gray-100 text-gray-800 text-[11px] font-medium px-2 py-0.5 rounded-lg border border-gray-200 whitespace-nowrap">
                        {product.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-3">
                      <div className="font-bold text-gray-900 text-sm">
                        ${product.price.toFixed(2)}
                      </div>
                      {product.originalPrice && (
                        <div className="text-[10px] text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </div>
                      )}
                    </td>

                    {/* Discount */}
                    <td className="py-3 px-3">
                      {product.discountPercent ? (
                        <span className="bg-red-100 text-red-700 text-[10px] font-black px-1.5 py-0.5 rounded">
                          -{product.discountPercent}%
                        </span>
                      ) : (
                        <span className="text-gray-400 text-[10px]">Sin oferta</span>
                      )}
                    </td>

                    {/* Stock Quick Editor */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white shadow-xs">
                          <button
                            onClick={() => handleInlineStockChange(product.id, Math.max(0, product.stockCount - 1))}
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
                            title="Disminuir 1"
                          >
                            -
                          </button>
                          <span className="px-2.5 py-1 font-bold text-xs text-gray-900 min-w-[32px] text-center">
                            {product.stockCount}
                          </span>
                          <button
                            onClick={() => handleInlineStockChange(product.id, product.stockCount + 1)}
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
                            title="Aumentar 1"
                          >
                            +
                          </button>
                        </div>

                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap ${
                          product.stockCount === 0 ? 'bg-red-100 text-red-800' :
                          product.stockCount <= 10 ? 'bg-amber-100 text-amber-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {product.stockCount === 0 ? 'Agotado' : product.stockCount <= 10 ? 'Bajo' : 'En Stock'}
                        </span>
                      </div>
                    </td>

                    {/* Badges / Features */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1 flex-wrap max-w-[140px]">
                        {product.isPrime && (
                          <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                            Express
                          </span>
                        )}
                        {product.isAmazonChoice && (
                          <span className="bg-[#232f3e] text-[#f3a847] text-[9px] font-bold px-1.5 py-0.2 rounded">
                            Choice
                          </span>
                        )}
                        {product.isBestSeller && (
                          <span className="bg-[#e67a00] text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                            Top
                          </span>
                        )}
                        {product.availableForStorePickup && (
                          <span className="bg-purple-100 text-purple-800 text-[9px] font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                            <Store className="w-2.5 h-2.5" /> Retiro
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-1.5 text-gray-500 hover:text-[#007185] hover:bg-gray-100 rounded-lg transition-colors"
                          title="Ver vista previa de cliente"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEditModal(product)}
                          className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar producto"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`¿Estás seguro de eliminar "${product.title}" del catálogo?`)) {
                              deleteProduct(product.id);
                            }
                          }}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      <Package className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                      <p className="font-semibold text-sm">No se encontraron productos con los filtros seleccionados.</p>
                      <button
                        onClick={() => {
                          setProductSearch('');
                          setSelectedCategoryFilter('all');
                          setStockFilter('all');
                        }}
                        className="mt-2 text-xs text-[#007185] hover:underline font-bold"
                      >
                        Limpiar filtros
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 3: ORDERS & SALES TAB */}
      {activeAdminSection === 'orders' && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
          {/* Orders Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5 flex-1">
              <div className="relative flex-1 sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar por # rastreo, cliente o artículo..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
                />
              </div>

              {/* Status Filter */}
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-xs rounded-xl px-2.5 py-2 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
              >
                <option value="all">Todos los estados</option>
                <option value="confirmed">Confirmado</option>
                <option value="preparing">En Preparación</option>
                <option value="in_transit">En Tránsito</option>
                <option value="out_for_delivery">En Reparto</option>
                <option value="ready_for_store_pickup">Listo en Tienda</option>
                <option value="delivered">Entregado</option>
              </select>

              {/* Delivery Type Filter */}
              <select
                value={orderDeliveryFilter}
                onChange={(e) => setOrderDeliveryFilter(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-xs rounded-xl px-2.5 py-2 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
              >
                <option value="all">Todas las modalidades</option>
                <option value="store_pickup">Retiro en Sucursal / Locker</option>
                <option value="home_delivery">Envío a Domicilio</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveAdminSection('qr_scanner')}
                className="bg-purple-900 hover:bg-purple-950 text-[#ffd814] font-black px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs border border-amber-400/40 cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-[#ffd814]" />
                <span>Escanear QR de Cliente</span>
              </button>
              <span className="text-xs font-bold text-gray-500 hidden sm:inline">
                {filteredOrders.length} pedidos
              </span>
            </div>
          </div>

          {/* Orders Detailed Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 font-bold uppercase text-[10px] border-b border-gray-200">
                <tr>
                  <th className="py-3 px-3">Pedido & Fecha</th>
                  <th className="py-3 px-3">Cliente / Destino</th>
                  <th className="py-3 px-3">Artículos</th>
                  <th className="py-3 px-3">Total</th>
                  <th className="py-3 px-3">Modalidad</th>
                  <th className="py-3 px-3">Estado de Rastreo</th>
                  <th className="py-3 px-3 text-right">Actualizar Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/80 transition-colors">
                    
                    {/* Order ID & Date */}
                    <td className="py-3 px-3">
                      <span className="font-bold text-gray-900 text-sm block">#{ord.trackingNumber}</span>
                      <span className="text-[10px] text-gray-400">{ord.date}</span>
                    </td>

                    {/* Customer info */}
                    <td className="py-3 px-3">
                      <span className="font-semibold text-gray-800 block">
                        {ord.shippingAddress?.fullName || 'Carlos Mendoza'}
                      </span>
                      <span className="text-[10px] text-gray-500 block truncate max-w-[170px]">
                        {ord.deliveryType === 'store_pickup' ? `🏬 ${ord.pickupStore?.name}` : `🏠 ${ord.shippingAddress?.street}, ${ord.shippingAddress?.city}`}
                      </span>
                      {ord.pickupPin && (
                        <span className="text-[10px] text-purple-700 font-bold block mt-0.5">
                          PIN de Retiro: {ord.pickupPin}
                        </span>
                      )}
                    </td>

                    {/* Items */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5">
                        {ord.items.slice(0, 3).map((item, i) => (
                          <img
                            key={i}
                            src={item.image}
                            alt={item.title}
                            title={`${item.title} (${item.quantity}x)`}
                            className="w-8 h-8 object-contain bg-white rounded border border-gray-200 p-0.5"
                          />
                        ))}
                        {ord.items.length > 3 && (
                          <span className="text-[10px] font-bold text-gray-500 bg-gray-100 rounded px-1.5 py-1">
                            +{ord.items.length - 3}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-500 block mt-1">
                        {ord.items.reduce((sum, item) => sum + item.quantity, 0)} artículos
                      </span>
                    </td>

                    {/* Total Amount */}
                    <td className="py-3 px-3">
                      <span className="font-black text-gray-900 text-sm block">${ord.total.toFixed(2)}</span>
                      <span className="text-[10px] text-gray-400 block">
                        {ord.paymentMethod.brand || 'Tarjeta'} •••• {ord.paymentMethod.last4 || '4242'}
                      </span>
                    </td>

                    {/* Delivery Mode */}
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ord.deliveryType === 'store_pickup' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {ord.deliveryType === 'store_pickup' ? <Store className="w-3 h-3" /> : <Truck className="w-3 h-3" />}
                        {ord.deliveryType === 'store_pickup' ? 'Retiro en Tienda' : 'Entrega a Domicilio'}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-3">
                      <span className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        ord.currentStatus === 'delivered' ? 'bg-gray-100 text-gray-700' :
                        ord.currentStatus === 'ready_for_store_pickup' ? 'bg-emerald-100 text-emerald-800' :
                        ord.currentStatus === 'in_transit' || ord.currentStatus === 'out_for_delivery' ? 'bg-amber-100 text-amber-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {ord.currentStatus === 'delivered' ? '✓ Entregado' :
                         ord.currentStatus === 'ready_for_store_pickup' ? '🏬 Listo en Tienda' :
                         ord.currentStatus === 'out_for_delivery' ? '🚚 En Reparto' :
                         ord.currentStatus === 'in_transit' ? '📦 En Tránsito' : '⏳ Preparando'}
                      </span>
                    </td>

                    {/* Quick Status Dropdown Updater */}
                    <td className="py-3 px-3 text-right">
                      <select
                        value={ord.currentStatus}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as TrackingStatus)}
                        className="bg-gray-50 hover:bg-white border border-gray-300 text-xs rounded-xl px-2 py-1 font-semibold text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847] cursor-pointer"
                      >
                        <option value="confirmed">1. Confirmado</option>
                        <option value="preparing">2. En Preparación</option>
                        <option value="in_transit">3. En Tránsito</option>
                        <option value="out_for_delivery">4. En Reparto</option>
                        <option value="ready_for_store_pickup">5. Listo para Retiro</option>
                        <option value="delivered">6. Entregado / Retirado</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 4: STORES & LOGISTICS TAB */}
      {activeAdminSection === 'stores' && (
        <div className="space-y-6">
          {/* Stores Management Header & Controls */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar sucursal por nombre, dirección, zona o ciudad..."
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
                />
              </div>
              <span className="text-xs font-bold text-gray-500">
                {filteredStores.length} de {stores.length} sucursales
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="admin-reset-stores-btn"
                onClick={() => {
                  if (window.confirm('¿Deseas restablecer las direcciones de todas las sucursales a los valores predeterminados?')) {
                    resetStoresToDefault();
                  }
                }}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Restaurar direcciones predeterminadas"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer Direcciones</span>
              </button>
            </div>
          </div>

          {/* Stores Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStores.map((store) => {
              const storeOrders = orders.filter(o => o.pickupStore?.id === store.id && o.deliveryType === 'store_pickup');
              const pendingPickups = storeOrders.filter(o => o.currentStatus === 'ready_for_store_pickup').length;

              return (
                <div 
                  key={store.id} 
                  id={`admin-store-card-${store.id}`}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Header with code and icon */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            {store.code}
                          </span>
                          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            ● Activa
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-base mt-1.5 leading-snug">
                          {store.name}
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100">
                        <Store className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Address Box */}
                    <div className="bg-amber-50/50 border border-amber-200/70 rounded-xl p-3 space-y-1.5">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Dirección Física</p>
                          <p className="text-xs font-semibold text-gray-900 leading-relaxed">
                            {store.address}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1 border-t border-amber-200/50 text-[11px] text-gray-600">
                        <span className="bg-white/80 px-2 py-0.5 rounded-md font-medium border border-amber-200/50">
                          🏙️ {store.city}
                        </span>
                        <span className="bg-white/80 px-2 py-0.5 rounded-md font-medium border border-amber-200/50">
                          📍 {store.zone}
                        </span>
                      </div>
                    </div>

                    {/* Operational Details */}
                    <div className="space-y-2 text-xs text-gray-600 pt-1">
                      <div className="flex items-center justify-between py-1 border-b border-gray-100">
                        <span className="flex items-center gap-1.5 text-gray-500">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          Horario:
                        </span>
                        <strong className="text-gray-900 font-medium text-right text-[11px] max-w-[180px] truncate" title={store.hours}>
                          {store.hours}
                        </strong>
                      </div>

                      <div className="flex items-center justify-between py-1 border-b border-gray-100">
                        <span className="flex items-center gap-1.5 text-gray-500">
                          <Phone className="w-3.5 h-3.5 text-gray-400" />
                          Teléfono:
                        </span>
                        <strong className="text-gray-900 font-medium text-[11px]">
                          {store.phone}
                        </strong>
                      </div>

                      <div className="flex items-center justify-between py-1 border-b border-gray-100">
                        <span className="flex items-center gap-1.5 text-gray-500">
                          <Box className="w-3.5 h-3.5 text-gray-400" />
                          Mostrador:
                        </span>
                        <strong className="text-gray-900 font-medium text-[11px]">
                          {store.pickupCounter}
                        </strong>
                      </div>

                      <div className="flex items-center justify-between py-1">
                        <span className="flex items-center gap-1.5 text-gray-500">
                          <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                          Casillero:
                        </span>
                        <strong className={`text-[11px] font-medium ${store.hasLockers ? 'text-emerald-700 font-semibold' : 'text-gray-400'}`}>
                          {store.hasLockers ? `✓ ${store.lockerName || 'Disponible'}` : 'Sin casillero'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Stats & Edit Action Button */}
                  <div className="pt-3 border-t border-gray-100 space-y-3">
                    <div className="bg-gray-50 rounded-xl p-2.5 flex items-center justify-between border border-gray-100">
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">Paquetes Listos</p>
                        <p className="text-sm font-black text-gray-900">{pendingPickups} en espera</p>
                      </div>
                      <span className="text-xs text-[#007185] font-bold">
                        {storeOrders.length} pedidos totales
                      </span>
                    </div>

                    <button
                      id={`btn-edit-store-${store.id}`}
                      onClick={() => handleOpenEditStore(store)}
                      className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-[0.99] text-gray-950 font-bold py-2.5 px-3 rounded-xl text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4 stroke-[2.5]" />
                      <span>Editar Dirección & Sucursal</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CATEGORIES MANAGEMENT SECTION */}
      {activeAdminSection === 'categories' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Categories Section Header & Search */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-pink-500" />
                <h2 className="text-base sm:text-lg font-black text-gray-900">
                  Gestión de Departamentos & Categorías
                </h2>
                <span className="bg-pink-100 text-pink-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {categories.filter(c => c.slug !== 'todos').length} categorías
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Cambia el nombre de las categorías para actualizar el menú de navegación, filtros y productos en tiempo real.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar categoría..."
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
                />
              </div>

              <button
                id="btn-reset-categories-default"
                onClick={() => {
                  if (window.confirm('¿Deseas restablecer todas las categorías a sus nombres originales de fábrica?')) {
                    resetCategoriesToDefault();
                  }
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-colors border border-gray-200 cursor-pointer whitespace-nowrap"
                title="Restaurar nombres originales de las categorías"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer Nombres</span>
              </button>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCategories.map((cat) => {
              const productCount = categoryProductCounts[cat.slug] || categoryProductCounts[cat.name] || 0;
              const isInlineEditing = inlineEditCatId === cat.id;

              return (
                <div
                  key={cat.id}
                  id={`category-card-${cat.id}`}
                  className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  {/* Category Card Header with Banner */}
                  <div>
                    <div className="relative h-28 w-full bg-gray-100 overflow-hidden">
                      <img
                        src={cat.bannerImage}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                        <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-md border border-white/20">
                          slug: {cat.slug}
                        </span>
                        <span className="bg-[#ffd814] text-gray-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs">
                          {productCount} productos
                        </span>
                      </div>

                      {/* Title on banner */}
                      <div className="absolute bottom-2.5 left-3 right-3">
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">ID: {cat.id}</p>
                        <h3 className="text-white font-black text-base truncate">
                          {cat.name}
                        </h3>
                      </div>
                    </div>

                    {/* Category Details & Subcategories */}
                    <div className="p-4 space-y-3">
                      {/* Inline Name Editor or Display */}
                      {isInlineEditing ? (
                        <div className="bg-amber-50/80 border border-amber-300 p-2.5 rounded-xl space-y-2">
                          <label className="block text-[11px] font-bold text-amber-900">
                            Nuevo Nombre:
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="text"
                              autoFocus
                              value={inlineCatName}
                              onChange={(e) => setInlineCatName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveInlineCategory(cat.id);
                                if (e.key === 'Escape') setInlineEditCatId(null);
                              }}
                              className="flex-1 px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-[#f3a847]"
                            />
                            <button
                              onClick={() => handleSaveInlineCategory(cat.id)}
                              className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer"
                              title="Guardar nombre"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setInlineEditCatId(null)}
                              className="p-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors cursor-pointer"
                              title="Cancelar"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2.5 border border-gray-100">
                          <div>
                            <span className="text-[10px] text-gray-500 font-bold uppercase block">Nombre visible</span>
                            <span className="text-xs font-bold text-gray-900">{cat.name}</span>
                          </div>
                          <button
                            onClick={() => handleStartInlineCategoryEdit(cat)}
                            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
                            title="Edición rápida"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Subcategories preview tags */}
                      <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1.5">
                          Subcategorías incluidas ({cat.subcategories.length}):
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {cat.subcategories.map((sub, idx) => (
                            <span
                              key={idx}
                              className="bg-gray-100 text-gray-700 text-[10px] px-2 py-0.5 rounded-md font-medium"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-4 pt-0">
                    <button
                      id={`btn-edit-category-modal-${cat.id}`}
                      onClick={() => handleOpenCategoryEditModal(cat)}
                      className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-[0.99] text-gray-950 font-bold py-2.5 px-3 rounded-xl text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FolderEdit className="w-4 h-4 stroke-[2.5]" />
                      <span>Cambiar Nombre de Categoría</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCategories.length === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <Tag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-gray-700">No se encontraron categorías</h3>
              <p className="text-xs text-gray-500 mt-1">Prueba con otro término de búsqueda.</p>
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: BANNERS & CAROUSELS MANAGEMENT */}
      {activeAdminSection === 'banners' && (
        <AdminBannersManager />
      )}

      {/* SECTION 6: CUSTOMER QR SCANNER & PRODUCT VIEWER */}
      {activeAdminSection === 'qr_scanner' && (
        <AdminCustomerQrScanner />
      )}

      {/* EDIT STORE LOCATION & ADDRESS MODAL */}
      {isStoreEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="bg-[#232f3e] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#f3a847] text-gray-950 flex items-center justify-center">
                  <MapPin className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Editar Dirección de Sucursal</h3>
                  <span className="text-[10px] text-gray-300 font-mono">Código: {storeFormData.code}</span>
                </div>
              </div>
              <button
                onClick={() => setIsStoreEditModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveStore} className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              
              {/* Branch Name */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">Nombre de la Sucursal *</label>
                <input
                  type="text"
                  required
                  value={storeFormData.name}
                  onChange={(e) => setStoreFormData({ ...storeFormData, name: e.target.value })}
                  placeholder="Ej. shopsespress Hub Central - Av. Reforma"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                />
              </div>

              {/* Main Address */}
              <div>
                <label className="block font-bold text-gray-700 mb-1 flex items-center gap-1.5 text-[#c7511f]">
                  <MapPin className="w-3.5 h-3.5" />
                  Dirección Completa (Calle, Número, Plaza o Referencia) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={storeFormData.address}
                  onChange={(e) => setStoreFormData({ ...storeFormData, address: e.target.value })}
                  placeholder="Ej. Paseo de la Reforma 222, Piso 1 (Mostrador Express)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs font-medium"
                />
              </div>

              {/* City and Zone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Ciudad / Municipio / Estado *</label>
                  <input
                    type="text"
                    required
                    value={storeFormData.city}
                    onChange={(e) => setStoreFormData({ ...storeFormData, city: e.target.value })}
                    placeholder="Ej. Ciudad de México"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Zona / Colonia / Delegación *</label>
                  <input
                    type="text"
                    required
                    value={storeFormData.zone}
                    onChange={(e) => setStoreFormData({ ...storeFormData, zone: e.target.value })}
                    placeholder="Ej. Centro / Cuauhtémoc"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>
              </div>

              {/* Hours and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Horario de Atención *</label>
                  <input
                    type="text"
                    required
                    value={storeFormData.hours}
                    onChange={(e) => setStoreFormData({ ...storeFormData, hours: e.target.value })}
                    placeholder="Ej. Lun - Dom: 08:00 a 22:00 hrs"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Teléfono Directo de Sucursal *</label>
                  <input
                    type="text"
                    required
                    value={storeFormData.phone}
                    onChange={(e) => setStoreFormData({ ...storeFormData, phone: e.target.value })}
                    placeholder="Ej. +52 55 5200 4001"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>
              </div>

              {/* Pickup Counter & Lockers */}
              <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Mostrador de Retiro Express *</label>
                  <input
                    type="text"
                    required
                    value={storeFormData.pickupCounter}
                    onChange={(e) => setStoreFormData({ ...storeFormData, pickupCounter: e.target.value })}
                    placeholder="Ej. Mostrador de Retiro Rápido A-12"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>

                <div className="space-y-2 pt-1 border-t border-gray-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={storeFormData.hasLockers}
                      onChange={(e) => setStoreFormData({ ...storeFormData, hasLockers: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-[#f3a847]"
                    />
                    <span className="font-bold text-gray-800">
                      Cuenta con Casillero Inteligente (shopsLocker 24/7)
                    </span>
                  </label>

                  {storeFormData.hasLockers && (
                    <div className="pl-6">
                      <label className="block font-semibold text-gray-600 mb-1">Nombre / Identificador del Locker</label>
                      <input
                        type="text"
                        value={storeFormData.lockerName}
                        onChange={(e) => setStoreFormData({ ...storeFormData, lockerName: e.target.value })}
                        placeholder="Ej. Casillero shopsLocker 'Águila'"
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={storeFormData.availableForPickupToday}
                      onChange={(e) => setStoreFormData({ ...storeFormData, availableForPickupToday: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-[#f3a847]"
                    />
                    <span className="font-semibold text-gray-800">
                      Habilitar retiro en el mismo día (Same-Day Store Pickup)
                    </span>
                  </label>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsStoreEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-save-store-address"
                  className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar Cambios de Dirección</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT CATEGORY MODAL */}
      {isCategoryModalOpen && selectedCategoryForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="bg-[#232f3e] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-500 text-white flex items-center justify-center">
                  <Tag className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Editar Nombre de Categoría</h3>
                  <span className="text-[10px] text-gray-300 font-mono">ID: {selectedCategoryForModal.id} • Slug: {selectedCategoryForModal.slug}</span>
                </div>
              </div>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveCategoryModal} className="p-5 space-y-4 text-xs">
              {/* Category Image Banner Preview */}
              <div className="relative h-20 w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={selectedCategoryForModal.bannerImage}
                  alt={selectedCategoryForModal.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3">
                  <span className="text-white font-bold text-sm truncate">
                    {categoryNameInput || selectedCategoryForModal.name}
                  </span>
                </div>
              </div>

              {/* Category Name Input */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Nombre de la Categoría / Departamento *
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={categoryNameInput}
                  onChange={(e) => setCategoryNameInput(e.target.value)}
                  placeholder="Ej. Electrónica, Audio & Gadgets"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-sm font-bold text-gray-900 bg-white"
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  Este nombre se mostrará en la barra de navegación, menús desplegables y filtros de búsqueda.
                </p>
              </div>

              {/* Readonly Slug */}
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-gray-500 font-semibold">Identificador de Ruta (Slug):</span>
                  <span className="font-mono bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-800 font-bold">
                    {selectedCategoryForModal.slug}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-gray-500 font-semibold">Productos vinculados:</span>
                  <span className="font-bold text-[#007185]">
                    {categoryProductCounts[selectedCategoryForModal.slug] || categoryProductCounts[selectedCategoryForModal.name] || 0} artículos
                  </span>
                </div>
              </div>

              {/* Subcategories */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Subcategorías que agrupa:
                </label>
                <div className="flex flex-wrap gap-1.5 p-2.5 bg-gray-50 rounded-xl border border-gray-200">
                  {selectedCategoryForModal.subcategories.map((sub, i) => (
                    <span key={i} className="bg-white border border-gray-200 text-gray-700 text-[10px] px-2 py-0.5 rounded-md font-medium">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sync Notice */}
              <div className="flex items-start gap-2 p-3 bg-blue-50 text-blue-900 rounded-xl border border-blue-200 text-[11px]">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Sincronización instantánea:</strong> Al guardar, los productos asociados actualizarán su nombre de categoría visible y se reflejará de inmediato en toda la tienda.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-save-category-name"
                  className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar Nombre de Categoría</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="bg-[#232f3e] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-[#f3a847]" />
                <h3 className="font-bold text-base">
                  {editingProductId ? 'Editar Producto del Catálogo' : 'Agregar Nuevo Producto al Catálogo'}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProduct} className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              {/* Title & Brand */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-gray-700 mb-1">Título del Producto *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ej. Sony WH-1000XM5 Auriculares Cancelación de Ruido"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Marca *</label>
                  <input
                    type="text"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Ej. Sony, Apple, Samsung"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Category & Department */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">Categoría / Departamento *</label>
                <select
                  value={formData.categorySlug}
                  onChange={(e) => setFormData({ ...formData, categorySlug: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                >
                  {categories.filter(c => c.slug !== 'todos').map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Precio Venta ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Precio Original ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Descuento (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Stock (Unidades) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Badges & Logistics Checkboxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <label className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPrime}
                    onChange={(e) => setFormData({ ...formData, isPrime: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847]"
                  />
                  <span className="font-semibold text-gray-800">Envío Express</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isAmazonChoice}
                    onChange={(e) => setFormData({ ...formData, isAmazonChoice: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847]"
                  />
                  <span className="font-semibold text-gray-800">Choice Express</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847]"
                  />
                  <span className="font-semibold text-gray-800">Más Vendido</span>
                </label>

                <label className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.availableForStorePickup}
                    onChange={(e) => setFormData({ ...formData, availableForStorePickup: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847]"
                  />
                  <span className="font-semibold text-gray-800">Retiro en Tienda</span>
                </label>
              </div>

              {/* Images URL */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  URLs de Imágenes (una por línea)
                </label>
                <textarea
                  rows={2}
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden font-mono text-[11px]"
                />
              </div>

              {/* Description & Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Descripción del Producto</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Características Clave (una por línea)</label>
                  <textarea
                    rows={3}
                    value={formData.features}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProductId ? 'Guardar Cambios' : 'Crear Producto'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
