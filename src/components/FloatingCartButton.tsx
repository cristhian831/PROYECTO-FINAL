import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, ArrowRight } from 'lucide-react';

export const FloatingCartButton: React.FC = () => {
  const { cartCount, cartSubtotal, setIsCartDrawerOpen, activeTab } = useStore();

  // Hide on checkout or if cart is empty or on admin
  if (cartCount === 0 || activeTab === 'admin') return null;

  return (
    <div className="fixed bottom-16 sm:bottom-5 left-4 sm:left-6 z-40 animate-in slide-in-from-bottom-5 duration-300">
      <button
        id="floating-quick-cart-btn"
        onClick={() => setIsCartDrawerOpen(true)}
        className="group bg-[#131921] hover:bg-[#232f3e] text-white p-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-2xl border-2 border-[#f3a847] flex items-center gap-3 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Abrir carrito rápido para elegir productos"
      >
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-[#ffd814] text-gray-950 flex items-center justify-center font-black">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <span className="absolute -top-1.5 -right-1.5 bg-[#e67a00] text-white text-[10px] font-black px-1.5 py-0.2 rounded-full ring-2 ring-[#131921]">
            {cartCount}
          </span>
        </div>

        <div className="hidden sm:block text-left">
          <p className="text-[10px] uppercase font-bold text-gray-400 leading-none">
            Carrito de Compras
          </p>
          <p className="text-xs font-black text-[#ffd814] mt-0.5">
            ${cartSubtotal.toFixed(2)} MXN
          </p>
        </div>

        <div className="hidden md:flex items-center gap-1 pl-1 text-xs font-bold text-white group-hover:text-[#ffd814] transition-colors">
          <span>Ver / Elegir</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </button>
    </div>
  );
};
