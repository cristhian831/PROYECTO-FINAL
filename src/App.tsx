import React, { useMemo } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { SubNavbar } from './components/SubNavbar';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartView } from './components/CartView';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingView } from './components/OrderTrackingView';
import { OrdersListView } from './components/OrdersListView';
import { CatalogView } from './components/CatalogView';
import { AccountView } from './components/AccountView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthModal } from './components/AuthModal';
import { StoreLocatorModal } from './components/StoreLocatorModal';
import { ToastContainer } from './components/ToastContainer';
import { QuickCartDrawer } from './components/QuickCartDrawer';
import { FloatingCartButton } from './components/FloatingCartButton';
import { OrdersBanner } from './components/OrdersBanner';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { ArrowRight, RotateCcw, Tag, Sparkles, Filter } from 'lucide-react';

const MainContent: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab,
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    promoBanners
  } = useStore();

  const activePromoBanners = useMemo(() => {
    return promoBanners.filter((p) => p.active);
  }, [promoBanners]);

  // Filter products by selected category on Home page
  const displayedHomeProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'todos') {
      return products;
    }
    return products.filter(
      (p) =>
        p.categorySlug === selectedCategory ||
        p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [products, selectedCategory]);

  const activeCategoryObj = useMemo(() => {
    return categories.find((c) => c.slug === selectedCategory);
  }, [categories, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-[#eaeded] text-gray-900 font-sans antialiased selection:bg-[#f3a847] selection:text-gray-950">
      <ToastContainer />
      
      {/* Top Fixed Header & Sub Navigation */}
      <Header />
      <SubNavbar />

      {/* Dynamic Main View */}
      <main className="flex-1 pb-16 md:pb-0">
        {/* High-visibility Returns and Orders Banner on Main Screens */}
        {(activeTab === 'home' || activeTab === 'catalog') && (
          <OrdersBanner />
        )}

        {activeTab === 'home' && (
          <div className="space-y-6 pb-8">
            {/* Hero Carousel */}
            <HeroBanner />

            {/* Unified Products Showcase */}
            <div className="max-w-[1500px] mx-auto px-3 sm:px-4 -mt-4 sm:-mt-10 relative z-10">
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
                {/* Category Header & Filter Indicator */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded-md bg-[#ffd814] text-gray-950">
                        <Tag className="w-4 h-4" />
                      </span>
                      <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
                        {selectedCategory === 'todos' || !activeCategoryObj
                          ? 'Todos los Productos en Catálogo'
                          : activeCategoryObj.name}
                      </h2>
                      {selectedCategory !== 'todos' && (
                        <span className="bg-amber-100 text-[#c7511f] text-xs px-2.5 py-0.5 rounded-full font-bold">
                          {displayedHomeProducts.length} disponibles
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 mt-1">
                      {selectedCategory === 'todos' || !activeCategoryObj
                        ? `${products.length} artículos disponibles en todas las categorías con retiro inmediato y entrega express`
                        : `Mostrando artículos seleccionados en ${activeCategoryObj.name} • ${activeCategoryObj.subcategories.join(', ')}`}
                    </p>
                  </div>

                  {/* Actions when category is active */}
                  <div className="flex items-center gap-2 shrink-0">
                    {selectedCategory !== 'todos' && (
                      <button
                        id="home-reset-category-filter-btn"
                        onClick={() => setSelectedCategory('todos')}
                        className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Ver todas las categorías</span>
                      </button>
                    )}

                    <button
                      id="home-view-in-full-catalog-btn"
                      onClick={() => setActiveTab('catalog')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Filter className="w-3.5 h-3.5" />
                      <span>Filtros avanzados en Catálogo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Product Grid */}
                {displayedHomeProducts.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-2.5 sm:gap-3.5">
                    {displayedHomeProducts.map((prod) => (
                      <ProductCard key={prod.id} product={prod} />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <Tag className="w-10 h-10 text-gray-400 mx-auto" />
                    <h3 className="text-base font-bold text-gray-700">
                      No hay productos registrados en esta categoría
                    </h3>
                    <p className="text-xs text-gray-500 max-w-md mx-auto">
                      Puedes agregar nuevos productos a esta categoría desde el panel de administración o explorar el resto del catálogo.
                    </p>
                    <button
                      onClick={() => setSelectedCategory('todos')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Volver a Todos los Productos</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Dynamic Promotional Strips / Promo Cards (Configured by Admin) */}
              {activePromoBanners.length > 0 && (
                <div className="pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {activePromoBanners.map((promo) => (
                      <div
                        key={promo.id}
                        onClick={() => {
                          if (promo.categorySlug && promo.categorySlug !== 'todos') {
                            setSelectedCategory(promo.categorySlug);
                          }
                          setActiveTab(promo.targetTab || 'catalog');
                        }}
                        className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-md transition-all border border-gray-200 bg-gray-900 h-44 flex flex-col justify-between p-4"
                      >
                        <img
                          src={promo.imageUrl}
                          alt={promo.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                        <div className="relative z-10 flex items-center justify-between">
                          <span className={`${promo.bgAccentColor || 'bg-red-600'} text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm`}>
                            {promo.badge}
                          </span>
                        </div>

                        <div className="relative z-10 space-y-1">
                          <h3 className="text-white font-black text-base sm:text-lg leading-tight group-hover:text-[#ffd814] transition-colors drop-shadow">
                            {promo.title}
                          </h3>
                          {promo.subtitle && (
                            <p className="text-xs text-gray-200 line-clamp-1">
                              {promo.subtitle}
                            </p>
                          )}
                          <div className="pt-1.5 flex items-center gap-1 text-xs font-bold text-[#ffd814]">
                            <span>{promo.buttonText || 'Ver Más'}</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Catalog / Search Results View */}
        {activeTab === 'catalog' && <CatalogView />}

        {/* Deals of the Day View */}
        {activeTab === 'deals' && (
          <div className="space-y-6">
            <CatalogView />
          </div>
        )}

        {/* Shopping Cart View */}
        {activeTab === 'cart' && <CartView />}

        {/* Order History View */}
        {activeTab === 'orders' && <OrdersListView />}

        {/* Live Store Tracking & QR Pass View */}
        {activeTab === 'tracking' && <OrderTrackingView />}

        {/* User Account / Profile View */}
        {activeTab === 'account' && <AccountView />}

        {/* Administration & Inventory Control Dashboard */}
        {activeTab === 'admin' && <AdminDashboardView />}
      </main>

      {/* Global Modals & Drawers */}
      <QuickCartDrawer />
      <FloatingCartButton />
      <ProductDetailModal />
      <CheckoutModal />
      <AuthModal />
      <StoreLocatorModal />

      {/* Global Footer */}
      <Footer />

      {/* Persistent Mobile Bottom Navigation (Devoluciones y Pedidos Visible) */}
      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
