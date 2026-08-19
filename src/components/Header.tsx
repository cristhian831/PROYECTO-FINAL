import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  MapPin, 
  ShoppingCart, 
  User as UserIcon, 
  ChevronDown, 
  Package, 
  Heart, 
  LogOut, 
  Sparkles,
  Store,
  Menu,
  X,
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    user,
    isAdminUser,
    logout,
    setIsAuthModalOpen,
    setAuthModalMode,
    cartCount,
    setSelectedCategory,
    selectedStore,
    setIsStoreModalOpen,
    activeTab,
    setActiveTab,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    wishlist,
    orders,
  } = useStore();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-40 shadow-md">
      {/* Top Main Navigation Bar */}
      <div className="max-w-[1500px] mx-auto px-2 sm:px-4 py-2 flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-gray-300 hover:text-white hover:border border-white/20 rounded"
            aria-label="Abrir menú móvil"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <button
            id="brand-logo-btn"
            onClick={() => {
              setActiveTab('home');
              setSelectedCategory('todos');
            }}
            className="flex items-center gap-1.5 px-2 py-1 hover:border border-white/20 rounded text-left transition-colors group"
          >
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="font-black text-xl sm:text-2xl tracking-tighter text-white">shops</span>
                <span className="font-extrabold text-xl sm:text-2xl text-[#f3a847]">espress</span>
                <span className="text-[10px] ml-1 text-gray-400 font-medium tracking-normal hidden sm:inline">.com</span>
              </div>
              <div className="h-1 w-full relative -mt-1">
                {/* Amazon-like curve arrow */}
                <div className="w-full h-1 border-b-2 border-[#f3a847] rounded-[50%]" />
              </div>
            </div>
            {/* Logo without Prime badge */}
          </button>
        </div>

        {/* Deliver to / Store Selector */}
        <button
          id="header-deliver-to-btn"
          onClick={() => setIsStoreModalOpen(true)}
          className="hidden lg:flex items-center gap-1.5 px-2 py-1 hover:border border-white/20 rounded text-left text-xs transition-colors shrink-0 max-w-[210px]"
        >
          <MapPin className="w-4 h-4 text-gray-300 shrink-0 mt-2" />
          <div className="flex flex-col truncate">
            <span className="text-gray-400 text-[11px] leading-tight truncate">
              {user ? `Entregar a ${user.name.split(' ')[0]}` : 'Entregar en'}
            </span>
            <span className="font-bold text-white text-xs leading-tight truncate flex items-center gap-1">
              <Store className="w-3 h-3 text-[#f3a847]" />
              {selectedStore.zone}
            </span>
          </div>
        </button>

        {/* Central Mobile-App Style Compact Account Icon Button (Replaces Search Bar) */}
        <div className="flex-1 flex items-center justify-center relative" ref={accountMenuRef}>
          <button
            id="header-center-account-btn"
            onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
            className="flex items-center gap-2 bg-[#232f3e] hover:bg-[#2c3b4e] active:scale-95 border border-white/20 hover:border-[#f3a847] px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full transition-all shadow-xs group cursor-pointer"
            aria-expanded={isAccountMenuOpen}
            aria-label="Perfil de usuario y cuenta"
          >
            {/* Mobile App Style Avatar / Icon */}
            <div className="relative">
              {user ? (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#febd69] text-gray-950 font-black text-xs sm:text-sm flex items-center justify-center shadow-inner group-hover:bg-[#f3a847] transition-colors">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              ) : (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#131921] text-gray-200 flex items-center justify-center group-hover:text-[#f3a847] border border-white/10 transition-colors">
                  <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                </div>
              )}
              {user && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#232f3e] rounded-full" title="Usuario Activo" />
              )}
            </div>

            {/* Mobile-Friendly Compact Label */}
            <div className="hidden sm:flex flex-col text-left leading-none">
              <span className="text-[10px] text-gray-400 font-medium">
                {user ? `Hola, ${user.name.split(' ')[0]}` : 'Mi Cuenta'}
              </span>
              <span className="text-xs font-bold text-white group-hover:text-[#f3a847] flex items-center gap-0.5">
                {user ? 'Perfil' : 'Acceder'}
                <ChevronDown className={`w-3 h-3 text-gray-400 group-hover:text-white transition-transform ${isAccountMenuOpen ? 'rotate-180' : ''}`} />
              </span>
            </div>

            {/* Mobile Only Micro Chevron */}
            <ChevronDown className={`sm:hidden w-3 h-3 text-gray-400 group-hover:text-white transition-transform ${isAccountMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Account Dropdown Menu */}
          {isAccountMenuOpen && (
            <div 
              id="header-account-dropdown-menu"
              className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 sm:w-80 bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-200 py-3 z-50 animate-in fade-in zoom-in-95 duration-150"
            >
              {!user ? (
                <div className="px-4 pb-3 border-b border-gray-100 flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 mb-1">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <button
                    id="account-menu-signin-btn"
                    onClick={() => {
                      setAuthModalMode('login');
                      setIsAuthModalOpen(true);
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-2 rounded-lg text-xs shadow-sm transition-colors text-center"
                  >
                    Iniciar Sesión
                  </button>
                  <button
                    id="account-menu-register-btn"
                    onClick={() => {
                      setAuthModalMode('register');
                      setIsAuthModalOpen(true);
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-1.5 rounded-lg text-xs transition-colors text-center border border-gray-300"
                  >
                    Crear Cuenta Gratis
                  </button>
                  <p className="text-[11px] text-gray-500 text-center">
                    Guarda tus favoritos, pedidos y configura retiro en tienda.
                  </p>
                </div>
              ) : (
                <div className="px-4 pb-3 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center text-base ${
                      user.role === 'admin' || user.email === 'shopscristal8@gmail.com'
                        ? 'bg-purple-900 text-amber-400 border-2 border-amber-400'
                        : 'bg-amber-400 text-gray-950'
                    }`}>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{user.name}</p>
                      <p className="text-[11px] text-gray-500 truncate max-w-[150px]">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {(user.role === 'admin' || user.email === 'shopscristal8@gmail.com') ? (
                      <span className="bg-purple-700 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                        Admin
                      </span>
                    ) : user.primeMember ? (
                      <span className="bg-amber-500 text-gray-950 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                        VIP
                      </span>
                    ) : null}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 divide-x divide-gray-100 pt-2 px-2 text-xs">
                <div className="px-2 space-y-1.5">
                  <p className="font-bold text-gray-900 text-[11px] uppercase tracking-wider mb-1">Tus Listas</p>
                  <button
                    onClick={() => {
                      setActiveTab('catalog');
                      setIsAccountMenuOpen(false);
                    }}
                    className="text-left w-full text-gray-600 hover:text-[#c7511f] hover:underline py-0.5 flex items-center gap-1.5"
                  >
                    <Heart className="w-3.5 h-3.5 text-red-500" />
                    Deseos ({wishlist.length})
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('home');
                      setIsAccountMenuOpen(false);
                    }}
                    className="text-left w-full text-gray-600 hover:text-[#c7511f] hover:underline py-0.5"
                  >
                    Explorar Tienda
                  </button>
                </div>

                <div className="px-2 space-y-1.5">
                  <p className="font-bold text-gray-900 text-[11px] uppercase tracking-wider mb-1">Tu Cuenta</p>
                  <button
                    id="menu-orders-btn"
                    onClick={() => {
                      setActiveTab('orders');
                      setIsAccountMenuOpen(false);
                    }}
                    className="text-left w-full text-gray-600 hover:text-[#c7511f] hover:underline py-0.5 flex items-center gap-1.5 font-medium"
                  >
                    <Package className="w-3.5 h-3.5 text-blue-600" />
                    Mis Pedidos ({orders.length})
                  </button>
                  <button
                    id="menu-tracking-btn"
                    onClick={() => {
                      setActiveTab('tracking');
                      setIsAccountMenuOpen(false);
                    }}
                    className="text-left w-full text-[#c7511f] font-semibold hover:underline py-0.5 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Rastreo a Tienda
                  </button>
                  <button
                    id="menu-account-settings-btn"
                    onClick={() => {
                      setActiveTab('account');
                      setIsAccountMenuOpen(false);
                    }}
                    className="text-left w-full text-gray-600 hover:text-[#c7511f] hover:underline py-0.5 flex items-center gap-1.5"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-gray-500" />
                    Mi Perfil y Tienda
                  </button>
                  {isAdminUser && (
                    <button
                      id="menu-admin-btn"
                      onClick={() => {
                        setActiveTab('admin');
                        setIsAccountMenuOpen(false);
                      }}
                      className="text-left w-full text-purple-700 font-bold hover:underline py-0.5 flex items-center gap-1.5"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-purple-600" />
                      Panel de Administración
                    </button>
                  )}

                  {user && (
                    <button
                      id="menu-logout-btn"
                      onClick={() => {
                        logout();
                        setIsAccountMenuOpen(false);
                      }}
                      className="text-left w-full text-red-600 hover:underline pt-2 border-t border-gray-100 flex items-center gap-1.5 font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Cerrar Sesión
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          
          {/* Flag / Language */}
          <div className="hidden xl:flex items-center gap-1 px-2 py-1 hover:border border-white/20 rounded cursor-pointer text-xs font-bold text-gray-200">
            <span className="text-base">🇲🇽</span>
            <span>ES</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </div>

          {/* Returns & Orders (Devoluciones y Pedidos) - Prominent and clearly styled */}
          <button
            id="header-returns-orders-btn"
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border transition-all cursor-pointer ${
              activeTab === 'orders' || activeTab === 'tracking'
                ? 'bg-[#232f3e] border-[#f3a847] text-white shadow-xs'
                : 'bg-white/5 hover:bg-white/10 border-white/20 hover:border-white/40 text-gray-100'
            }`}
            title="Ver Devoluciones y Pedidos"
            aria-label="Ver Devoluciones y Pedidos"
          >
            <div className="relative shrink-0">
              <Package className="w-4 h-4 sm:w-5 sm:h-5 text-[#f3a847]" />
              {orders.some(o => o.currentStatus !== 'delivered') && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#131921] animate-ping" />
              )}
            </div>
            
            <div className="flex flex-col text-left leading-none">
              <span className="text-gray-300 text-[10px] sm:text-[11px] font-medium leading-tight">
                Devoluciones
              </span>
              <span className="font-bold text-xs sm:text-sm text-white leading-tight flex items-center gap-1 whitespace-nowrap">
                <span>y Pedidos</span>
                {orders.length > 0 && (
                  <span className="bg-[#f3a847] text-gray-950 text-[10px] font-black px-1.5 py-0.2 rounded-full hidden sm:inline">
                    {orders.length}
                  </span>
                )}
              </span>
            </div>
          </button>

          {/* Cart Icon & Counter */}
          <button
            id="header-cart-btn"
            onClick={() => setIsCartDrawerOpen(true)}
            className={`relative flex items-end gap-1 px-2 py-1 hover:border border-white/20 rounded transition-colors cursor-pointer ${
              activeTab === 'cart' || isCartDrawerOpen ? 'bg-[#232f3e] border-white/40' : ''
            }`}
            title="Abrir Carrito y Elegir Productos"
            aria-label="Abrir carrito de compras"
          >
            <div className="relative">
              <ShoppingCart className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              <span 
                id="cart-badge-count"
                className="absolute -top-1 right-2 sm:right-2.5 font-bold text-[#f3a847] text-xs sm:text-sm bg-transparent rounded-full px-1 text-center"
              >
                {cartCount}
              </span>
            </div>
            <span className="hidden sm:inline font-bold text-xs sm:text-sm text-white pb-0.5">
              Carrito
            </span>
          </button>

        </div>
      </div>

      {/* Mobile Location Selector Row */}
      <div className="lg:hidden bg-[#232f3e] px-3 py-1.5 flex items-center justify-between text-xs border-t border-gray-700/50">
        <button
          onClick={() => setIsStoreModalOpen(true)}
          className="flex items-center gap-1.5 text-gray-200 hover:text-white truncate"
        >
          <MapPin className="w-3.5 h-3.5 text-[#f3a847] shrink-0" />
          <span className="truncate">Retiro en: <strong>{selectedStore.name}</strong></span>
        </button>
        <span className="text-[10px] text-emerald-400 font-semibold uppercase bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800">
          Locker Activo
        </span>
      </div>

      {/* Mobile Menu Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#232f3e] border-t border-gray-700 px-4 py-3 space-y-3 text-sm animate-in slide-in-from-top duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-gray-700">
            <span className="font-bold text-white flex items-center gap-2">
              <UserIcon className="w-4 h-4 text-[#f3a847]" />
              {user ? user.name : 'Hola, Invitado'}
            </span>
            {!user ? (
              <div className="flex items-center gap-2">
                <button
                  id="mobile-menu-login-btn"
                  onClick={() => {
                    setAuthModalMode('login');
                    setIsAuthModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-3 py-1.5 rounded-lg text-xs shadow-xs"
                >
                  Iniciar Sesión
                </button>
                <button
                  id="mobile-menu-register-btn"
                  onClick={() => {
                    setAuthModalMode('register');
                    setIsAuthModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-3 py-1.5 rounded-lg text-xs border border-gray-600"
                >
                  Crear Cuenta
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab('account');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-xs text-[#f3a847] hover:underline font-semibold"
                >
                  Mi Perfil
                </button>
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-red-400 text-xs hover:underline font-medium"
                >
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => {
              setActiveTab('home');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-1 text-gray-200 hover:text-white"
          >
            🏠 Inicio y Ofertas
          </button>
          <button
            onClick={() => {
              setActiveTab('catalog');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-1 text-gray-200 hover:text-white"
          >
            📦 Catálogo Completo
          </button>
          <button
            id="mobile-menu-returns-orders-btn"
            onClick={() => {
              setActiveTab('orders');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 rounded-xl text-amber-300 font-black flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#ffd814]" />
              <span>📦 Devoluciones y Pedidos</span>
            </span>
            <span className="bg-[#ffd814] text-gray-950 text-xs px-2 py-0.5 rounded-full font-black">
              {orders.length} pedidos
            </span>
          </button>
          <button
            onClick={() => {
              setActiveTab('tracking');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-1.5 px-2 text-[#f3a847] font-bold flex items-center gap-2"
          >
            <span>🚚 Seguimiento a Tienda (En Vivo)</span>
          </button>
          <button
            onClick={() => {
              setIsStoreModalOpen(true);
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-1 text-gray-200 hover:text-white"
          >
            🏬 Sucursales y Casilleros
          </button>
          <button
            id="mobile-menu-admin-btn"
            onClick={() => {
              setActiveTab('admin');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-1.5 px-2 bg-[#131921] rounded text-[#f3a847] font-bold border border-gray-700 flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>⚙️ Panel de Administración</span>
          </button>
        </div>
      )}
    </header>
  );
};
