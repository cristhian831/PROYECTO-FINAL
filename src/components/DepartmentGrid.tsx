import React from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { Truck, ArrowRight, Star, ShieldCheck, Sparkles, ShoppingCart } from 'lucide-react';

export const DepartmentGrid: React.FC = () => {
  const { setSelectedCategory, setActiveTab, setSelectedProduct, setIsStoreModalOpen, addToCart } = useStore();

  const techProducts = PRODUCTS.filter((p) => p.categorySlug === 'electronica').slice(0, 4);
  const compProducts = PRODUCTS.filter((p) => p.categorySlug === 'computacion').slice(0, 4);
  const homeProducts = PRODUCTS.filter((p) => p.categorySlug === 'hogar').slice(0, 4);

  return (
    <div className="relative z-20 max-w-[1500px] mx-auto px-3 sm:px-6 -mt-12 sm:-mt-20 mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Card 1: Audio & Electrónica 4-in-1 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-4 sm:p-5 flex flex-col justify-between border border-gray-200">
          <div>
            <h2 className="font-bold text-lg text-gray-900 leading-snug mb-3">
              Audio y Auriculares Hi-Res
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {techProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="text-left group/item flex flex-col justify-between bg-gray-50/70 hover:bg-amber-50/40 p-1.5 rounded-lg border border-gray-100 hover:border-amber-300 transition-all relative"
                >
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="aspect-square bg-white rounded-md overflow-hidden border border-gray-100 flex items-center justify-center p-2 mb-1 group-hover/item:border-amber-400 transition-colors relative">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        className="w-full h-full object-contain group-hover/item:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[11px] text-gray-700 line-clamp-1 group-hover/item:text-[#c7511f]">
                      {prod.brand}
                    </span>
                  </button>

                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-gray-200/50">
                    <span className="text-xs font-bold text-gray-900">${prod.price}</span>
                    <button
                      id={`grid-add-cart-${prod.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(prod, 1);
                      }}
                      className="p-1 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 shadow-xs hover:shadow transition-all"
                      title="Agregar al carrito"
                      aria-label={`Agregar ${prod.title} al carrito`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('electronica');
              setActiveTab('catalog');
            }}
            className="text-xs text-[#007185] hover:text-[#c7511f] hover:underline font-semibold flex items-center gap-1 pt-2 border-t border-gray-100"
          >
            <span>Ver más en Electrónica</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Laptops & Computación 4-in-1 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-4 sm:p-5 flex flex-col justify-between border border-gray-200">
          <div>
            <h2 className="font-bold text-lg text-gray-900 leading-snug mb-3">
              Computadoras & Laptops M3
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {compProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="text-left group/item flex flex-col justify-between bg-gray-50/70 hover:bg-amber-50/40 p-1.5 rounded-lg border border-gray-100 hover:border-amber-300 transition-all relative"
                >
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="aspect-square bg-white rounded-md overflow-hidden border border-gray-100 flex items-center justify-center p-2 mb-1 group-hover/item:border-amber-400 transition-colors">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        className="w-full h-full object-contain group-hover/item:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[11px] text-gray-700 line-clamp-1 group-hover/item:text-[#c7511f]">
                      {prod.title.split(' ')[0]} {prod.title.split(' ')[1]}
                    </span>
                  </button>

                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-gray-200/50">
                    <span className="text-xs font-bold text-gray-900">${prod.price}</span>
                    <button
                      id={`grid-add-cart-${prod.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(prod, 1);
                      }}
                      className="p-1 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 shadow-xs hover:shadow transition-all"
                      title="Agregar al carrito"
                      aria-label={`Agregar ${prod.title} al carrito`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('computacion');
              setActiveTab('catalog');
            }}
            className="text-xs text-[#007185] hover:text-[#c7511f] hover:underline font-semibold flex items-center gap-1 pt-2 border-t border-gray-100"
          >
            <span>Explorar computación</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Hogar y Cocina Inteligente */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-4 sm:p-5 flex flex-col justify-between border border-gray-200">
          <div>
            <h2 className="font-bold text-lg text-gray-900 leading-snug mb-3">
              Hogar, Freidoras & Café
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {homeProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="text-left group/item flex flex-col justify-between bg-gray-50/70 hover:bg-amber-50/40 p-1.5 rounded-lg border border-gray-100 hover:border-amber-300 transition-all relative"
                >
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="aspect-square bg-white rounded-md overflow-hidden border border-gray-100 flex items-center justify-center p-2 mb-1 group-hover/item:border-amber-400 transition-colors">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        className="w-full h-full object-contain group-hover/item:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[11px] text-gray-700 line-clamp-1 group-hover/item:text-[#c7511f]">
                      {prod.brand}
                    </span>
                  </button>

                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-gray-200/50">
                    <span className="text-xs font-bold text-gray-900">${prod.price}</span>
                    <button
                      id={`grid-add-cart-${prod.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(prod, 1);
                      }}
                      className="p-1 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 shadow-xs hover:shadow transition-all"
                      title="Agregar al carrito"
                      aria-label={`Agregar ${prod.title} al carrito`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('hogar');
              setActiveTab('catalog');
            }}
            className="text-xs text-[#007185] hover:text-[#c7511f] hover:underline font-semibold flex items-center gap-1 pt-2 border-t border-gray-100"
          >
            <span>Ver electrodomésticos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 4: Highlight Store Pickup & Live Tracking */}
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-4 sm:p-5 flex flex-col justify-between border border-emerald-700/50">
          <div>
            <div className="inline-flex items-center gap-1 bg-amber-400 text-gray-950 font-black text-[10px] uppercase px-2 py-0.5 rounded mb-2">
              <Sparkles className="w-3 h-3" />
              <span>Nuevo Servicio</span>
            </div>
            <h2 className="font-black text-xl leading-snug mb-2 text-white">
              Rastreo en Vivo hasta tu Tienda
            </h2>
            <p className="text-xs text-emerald-100 leading-relaxed mb-4">
              Sigue tu paquete paso a paso desde el almacén central hasta el casillero o mostrador de retiro en tienda.
            </p>

            <div className="bg-white/10 rounded-lg p-3 space-y-2 border border-white/15 mb-3 text-xs">
              <div className="flex items-center gap-2 text-emerald-200">
                <Truck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Simulador interactivo de ruta</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Código QR y PIN de recolección</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/15">
            <button
              id="grid-live-tracking-btn"
              onClick={() => setActiveTab('tracking')}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-2 px-3 rounded-lg text-xs transition-colors text-center shadow-md flex items-center justify-center gap-1.5"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Ver Rastreador en Vivo</span>
            </button>
            <button
              onClick={() => setIsStoreModalOpen(true)}
              className="w-full bg-white/15 hover:bg-white/25 text-white font-medium py-1.5 px-3 rounded-lg text-xs transition-colors text-center"
            >
              Encontrar Sucursales shopsespress
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
