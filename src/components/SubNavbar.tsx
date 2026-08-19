import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Menu, 
  Flame, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  X,
  SlidersHorizontal,
  Package
} from 'lucide-react';

export const SubNavbar: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    categories,
    activeTab, 
    setActiveTab, 
    setIsStoreModalOpen,
    orders,
    user,
    isAdminUser,
    logout,
    setAuthModalMode,
    setIsAuthModalOpen,
  } = useStore();

  const [isCategoriesDrawerOpen, setIsCategoriesDrawerOpen] = useState(false);

  // Count active pending orders
  const activeOrdersCount = orders.filter(o => o.currentStatus !== 'delivered').length;

  return (
    <>
      <nav className="bg-[#232f3e] text-white text-xs sm:text-sm font-medium border-b border-gray-700/60 shadow-inner">
        <div className="max-w-[1500px] mx-auto px-2 sm:px-4 flex items-center justify-between overflow-x-auto no-scrollbar py-1">
          
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* All Categories Drawer Button */}
            <button
              id="subnav-all-categories-btn"
              onClick={() => setIsCategoriesDrawerOpen(true)}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded hover:border border-white/30 text-white font-bold transition-colors whitespace-nowrap"
            >
              <Menu className="w-4 h-4" />
              <span>Todo</span>
            </button>

            {/* Ofertas del Día */}
            <button
              id="subnav-deals-btn"
              onClick={() => {
                setSelectedCategory('todos');
                setActiveTab('deals');
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded hover:border border-white/30 transition-colors whitespace-nowrap ${
                activeTab === 'deals' ? 'bg-[#131921] text-[#f3a847] border border-white/40' : 'text-gray-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Ofertas del Día</span>
            </button>

            {/* DEVOLUCIONES Y PEDIDOS (HIGHLIGHTED VISIBILITY BUTTON) */}
            <button
              id="subnav-returns-orders-btn"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-black transition-all whitespace-nowrap relative cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#ffd814] text-gray-950 shadow-md ring-2 ring-amber-400'
                  : 'bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40'
              }`}
            >
              <Package className={`w-4 h-4 ${activeTab === 'orders' ? 'text-gray-950' : 'text-[#ffd814]'}`} />
              <span>Devoluciones y Pedidos</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                activeTab === 'orders' ? 'bg-gray-950 text-[#ffd814]' : 'bg-[#ffd814] text-gray-950'
              }`}>
                {orders.length}
              </span>
            </button>

            {/* RASTREO A TIENDA (HIGHLIGHTED FEATURE) */}
            <button
              id="subnav-tracking-hub-btn"
              onClick={() => setActiveTab('tracking')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-bold transition-all whitespace-nowrap relative ${
                activeTab === 'tracking'
                  ? 'bg-[#febd69] text-gray-950 shadow-md'
                  : 'bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 border border-emerald-500/40'
              }`}
            >
              <Truck className={`w-4 h-4 ${activeTab === 'tracking' ? 'text-gray-950' : 'text-emerald-300'}`} />
              <span>Rastreo a Tienda</span>
              {activeOrdersCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black animate-pulse">
                  {activeOrdersCount}
                </span>
              )}
            </button>

            {/* Direct Dynamic Category Links */}
            {categories
              .filter((c) => c.slug !== 'todos')
              .map((cat) => (
                <button
                  key={cat.id}
                  id={`subnav-cat-${cat.slug}`}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setActiveTab('catalog');
                  }}
                  className={`px-2.5 py-1.5 rounded hover:border border-white/30 transition-colors whitespace-nowrap ${
                    selectedCategory === cat.slug && activeTab === 'catalog'
                      ? 'text-[#f3a847] font-bold bg-[#131921] border border-white/30'
                      : 'text-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
          </div>

          {/* Right link: Store Finder & Admin */}
          <div className="flex items-center gap-2 shrink-0 pl-2">
            <button
              id="subnav-stores-btn"
              onClick={() => setIsStoreModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#37475a] hover:bg-[#485769] text-gray-100 text-xs font-semibold transition-colors whitespace-nowrap border border-gray-600/50"
            >
              <MapPin className="w-3.5 h-3.5 text-[#f3a847]" />
              <span>Sucursales & Lockers</span>
            </button>

            {/* Admin Dashboard - Only visible to the Administrator */}
            {isAdminUser && (
              <button
                id="subnav-admin-btn"
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold transition-all whitespace-nowrap border ${
                  activeTab === 'admin'
                    ? 'bg-[#febd69] text-gray-950 border-[#f3a847] shadow-sm'
                    : 'bg-[#131921] hover:bg-black/40 text-[#f3a847] border-[#f3a847]/40 hover:border-[#f3a847]'
                }`}
                title="Panel de Control de Inventario y Ventas (Exclusivo Administrador)"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Administración</span>
              </button>
            )}

            <div className="hidden 2xl:flex items-center gap-1 text-[11px] text-amber-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>¡Recoge hoy en tienda sin costo de envío!</span>
            </div>
          </div>

        </div>
      </nav>

      {/* Slide-over Drawer for All Categories */}
      {isCategoriesDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setIsCategoriesDrawerOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-80 max-w-[85vw] bg-white text-gray-900 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-250">
            {/* Header */}
            <div className="bg-[#232f3e] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#f3a847]" />
                <span className="font-bold text-base">Departamentos shopsespress</span>
              </div>
              <button
                onClick={() => setIsCategoriesDrawerOpen(false)}
                className="text-gray-300 hover:text-white p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* User Auth Banner in Drawer */}
            <div className="bg-[#131921] text-white p-4 border-b border-gray-700">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-400 text-gray-950 font-bold flex items-center justify-center text-sm">
                  {user ? user.name.charAt(0) : '👤'}
                </div>
                <div>
                  <p className="font-bold text-sm leading-tight text-white">
                    {user ? `Hola, ${user.name}` : 'Hola, identifícate'}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {user ? user.email : 'Accede a tus pedidos y beneficios'}
                  </p>
                </div>
              </div>
              {!user ? (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    id="drawer-login-btn"
                    onClick={() => {
                      setAuthModalMode('login');
                      setIsAuthModalOpen(true);
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-1.5 px-3 rounded-lg text-xs text-center shadow-xs transition-colors"
                  >
                    Iniciar Sesión
                  </button>
                  <button
                    id="drawer-register-btn"
                    onClick={() => {
                      setAuthModalMode('register');
                      setIsAuthModalOpen(true);
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-1.5 px-3 rounded-lg text-xs text-center border border-gray-600 transition-colors"
                  >
                    Crear Cuenta
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between pt-1 text-xs">
                  <button
                    onClick={() => {
                      setActiveTab('account');
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="text-[#f3a847] hover:underline font-semibold"
                  >
                    Ver mi cuenta →
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="text-red-400 hover:underline"
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>

            {/* Scrollable list of departments */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              <div>
                <p className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-2">Comprar por Departamento</p>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setActiveTab('catalog');
                        setIsCategoriesDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                        selectedCategory === cat.slug ? 'bg-amber-50 text-amber-900 font-bold' : 'hover:bg-gray-100 text-gray-800'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-gray-200" />

              <div>
                <p className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-2">Programas y Servicios</p>
                <div className="space-y-1">
                  <button
                    id="drawer-returns-orders-btn"
                    onClick={() => {
                      setActiveTab('orders');
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold border border-amber-200"
                  >
                    <span className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-amber-600" />
                      <span>📦 Devoluciones y Pedidos</span>
                    </span>
                    <span className="bg-amber-200 text-amber-900 text-xs px-2 py-0.5 rounded-full font-black">
                      {orders.length}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('tracking');
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-emerald-50 text-emerald-800 font-semibold"
                  >
                    <span>🚚 Rastreo en Tiempo Real hasta la Tienda</span>
                    <ChevronRight className="w-4 h-4 text-emerald-600" />
                  </button>
                  <button
                    onClick={() => {
                      setIsStoreModalOpen(true);
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-gray-100 text-gray-800"
                  >
                    <span>🏬 Directorio de Sucursales y Casilleros</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('deals');
                      setIsCategoriesDrawerOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-gray-100 text-gray-800"
                  >
                    <span>🔥 Ofertas Relámpago y Descuentos</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>

                  {isAdminUser && (
                    <button
                      id="drawer-admin-btn"
                      onClick={() => {
                        setActiveTab('admin');
                        setIsCategoriesDrawerOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left bg-purple-50 hover:bg-purple-100 text-purple-950 font-bold border border-purple-200 mt-2"
                    >
                      <span className="flex items-center gap-2">
                        <SlidersHorizontal className="w-4 h-4 text-purple-700" />
                        <span>Panel de Administración</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-purple-700" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-3 border-t border-gray-200 text-center text-xs text-gray-500">
              shopsespress © 2026
            </div>
          </div>
        </div>
      )}
    </>
  );
};
