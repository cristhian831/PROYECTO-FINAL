import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Home, 
  Search, 
  Package, 
  Truck, 
  User, 
  ShoppingCart,
  RotateCcw
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    cartCount, 
    setIsCartDrawerOpen, 
    orders,
    user 
  } = useStore();

  // If on admin tab, we might still want it or let admin use full view
  if (activeTab === 'admin') return null;

  const pendingOrdersCount = orders.filter(o => o.currentStatus !== 'delivered').length;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 bg-[#131921]/95 backdrop-blur-md text-white border-t border-gray-800 z-40 pb-safe">
      <div className="grid grid-cols-5 h-14 items-center px-1">
        
        {/* Tab 1: Inicio */}
        <button
          id="mobile-nav-home-btn"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === 'home' ? 'text-[#ffd814]' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Inicio</span>
        </button>

        {/* Tab 2: Catálogo */}
        <button
          id="mobile-nav-catalog-btn"
          onClick={() => setActiveTab('catalog')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === 'catalog' ? 'text-[#ffd814]' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Catálogo</span>
        </button>

        {/* Tab 3: DEVOLUCIONES Y PEDIDOS (CENTER HIGHLIGHTED) */}
        <button
          id="mobile-nav-returns-orders-btn"
          onClick={() => setActiveTab('orders')}
          className={`relative flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === 'orders'
              ? 'text-[#ffd814]'
              : 'text-gray-200 hover:text-white'
          }`}
        >
          <div className="relative">
            <div className={`p-1 rounded-lg ${activeTab === 'orders' ? 'bg-amber-400/20' : ''}`}>
              <Package className="w-5 h-5" />
            </div>
            {orders.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#ffd814] text-gray-950 text-[9px] font-black px-1.5 py-0.2 rounded-full ring-2 ring-[#131921]">
                {orders.length}
              </span>
            )}
          </div>
          <span className={`text-[10px] font-black mt-0.5 ${activeTab === 'orders' ? 'text-[#ffd814]' : 'text-amber-300'}`}>
            Pedidos
          </span>
        </button>

        {/* Tab 4: Rastreo en Vivo */}
        <button
          id="mobile-nav-tracking-btn"
          onClick={() => setActiveTab('tracking')}
          className={`relative flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === 'tracking' ? 'text-[#ffd814]' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <div className="relative">
            <Truck className="w-5 h-5" />
            {pendingOrdersCount > 0 && (
              <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#131921] animate-ping" />
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5">Rastreo</span>
        </button>

        {/* Tab 5: Mi Cuenta / Perfil */}
        <button
          id="mobile-nav-account-btn"
          onClick={() => setActiveTab('account')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeTab === 'account' ? 'text-[#ffd814]' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">
            {user ? 'Cuenta' : 'Acceder'}
          </span>
        </button>

      </div>
    </div>
  );
};
