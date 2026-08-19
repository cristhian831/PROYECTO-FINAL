import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShoppingBag, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  Store,
  ShieldCheck
} from 'lucide-react';
import { Product } from '../types';

export const QuickCartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
    products,
    addToCart,
    setActiveTab,
    setIsCheckoutModalOpen,
    setSelectedProduct,
    selectedStore,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const freeShippingThreshold = 50.0;
  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  // Recommended products to choose (not already in cart)
  const cartProductIds = new Set(cart.map((item) => item.product.id));
  const suggestedProducts = products
    .filter((p) => !cartProductIds.has(p.id))
    .slice(0, 4);

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handleGoToFullCart = () => {
    setIsCartDrawerOpen(false);
    setActiveTab('cart');
  };

  return (
    <div className="fixed inset-0 z-[9990] flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartDrawerOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md sm:max-w-lg bg-white h-full shadow-2xl z-10 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="bg-[#131921] text-white px-4 sm:px-6 py-4 flex items-center justify-between border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#ffd814] text-gray-950 flex items-center justify-center font-black">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-white leading-tight">
                Mi Carrito de Compras
              </h2>
              <p className="text-[11px] text-gray-400">
                {cartCount} {cartCount === 1 ? 'artículo elegido' : 'artículos elegidos'}
              </p>
            </div>
          </div>

          <button
            id="close-cart-drawer-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Tracker */}
        <div className="bg-amber-50/80 border-b border-amber-200/80 px-4 py-2.5 text-xs shrink-0">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-bold text-gray-900 flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#e77600]" />
              {isFreeShipping ? (
                <span className="text-emerald-700 font-black">¡Felicidades! Tienes Envío GRATIS</span>
              ) : (
                <span>Agrega <strong>${remainingForFreeShipping.toFixed(2)}</strong> más para <strong>Envío GRATIS</strong></span>
              )}
            </span>
            <span className="text-[10px] font-black text-amber-900 bg-amber-200/60 px-1.5 py-0.2 rounded">
              {progressPercent.toFixed(0)}%
            </span>
          </div>

          <div className="w-full bg-amber-200/60 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 rounded-full ${
                isFreeShipping ? 'bg-emerald-500' : 'bg-gradient-to-r from-[#ffd814] to-[#e77600]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {cart.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-gray-800">
                Tu carrito está vacío
              </h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Elige productos destacados a continuación para agregarlos con un solo clic.
              </p>
            </div>
          ) : (
            <div className="space-y-3 divide-y divide-gray-100">
              {cart.map((item) => (
                <div 
                  key={`${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}`}
                  className="pt-3 first:pt-0 flex items-start gap-3 text-xs"
                >
                  {/* Thumbnail */}
                  <div 
                    onClick={() => {
                      setSelectedProduct(item.product);
                      setIsCartDrawerOpen(false);
                    }}
                    className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-200 p-1.5 shrink-0 cursor-pointer overflow-hidden flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 
                      onClick={() => {
                        setSelectedProduct(item.product);
                        setIsCartDrawerOpen(false);
                      }}
                      className="font-bold text-gray-900 line-clamp-2 hover:text-[#c7511f] cursor-pointer transition-colors leading-snug"
                    >
                      {item.product.title}
                    </h4>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-black text-sm text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[10px] text-gray-500">
                          (${item.product.price.toFixed(2)} c/u)
                        </span>
                      )}
                    </div>

                    {item.selectedColor && (
                      <span className="text-[10px] text-gray-500 block">
                        Color: <strong>{item.selectedColor}</strong>
                      </span>
                    )}

                    {/* Quantity Selector & Remove Button */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden shadow-2xs">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 py-0.5 font-black text-xs text-gray-900 min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                        title="Eliminar del carrito"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Product Picker / Suggested Products to Choose */}
          {suggestedProducts.length > 0 && (
            <div className="pt-4 border-t border-gray-100 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider">
                  Elegir Más Productos Recomendados
                </h3>
              </div>

              <div className="space-y-2">
                {suggestedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-2.5 rounded-xl border border-gray-200 bg-gray-50/70 hover:bg-white hover:border-amber-300 transition-all flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        className="w-10 h-10 object-contain rounded bg-white p-1 border border-gray-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 truncate">{prod.title}</p>
                        <p className="font-black text-gray-900">${prod.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="px-2.5 py-1 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-lg text-[11px] shrink-0 transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Elegir</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Checkout & Summary */}
        <div className="bg-gray-50 p-4 sm:p-5 border-t border-gray-200 space-y-3 shrink-0">
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-gray-600">
              <span>Subtotal ({cartCount} artículos):</span>
              <span className="font-bold text-gray-900">${cartSubtotal.toFixed(2)} MXN</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>Retiro en Sucursal ({selectedStore.name}):</span>
              <span className="font-bold text-emerald-700">GRATIS</span>
            </div>
            <div className="flex items-center justify-between text-sm pt-1 border-t border-gray-200 font-black text-gray-900">
              <span>Total Estimado:</span>
              <span className="text-base text-gray-900">${cartSubtotal.toFixed(2)} MXN</span>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <button
              id="drawer-checkout-btn"
              disabled={cart.length === 0}
              onClick={handleCheckout}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] disabled:bg-gray-200 disabled:text-gray-400 text-gray-950 font-black py-3 px-4 rounded-full text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-gray-950" />
              <span>Proceder al Pago Seguro ({cartCount})</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleGoToFullCart}
                className="flex-1 py-2 px-3 bg-white hover:bg-gray-100 text-gray-800 font-bold border border-gray-300 rounded-full text-xs transition-colors text-center cursor-pointer"
              >
                Ver Carrito Completo
              </button>

              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="py-2 px-4 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Seguir Comprando
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
