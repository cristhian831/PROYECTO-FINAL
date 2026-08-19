import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Trash2, 
  Bookmark, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck, 
  CheckCircle2, 
  Truck, 
  Store,
  Tag,
  Plus,
  Minus,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { CATEGORIES } from '../data/products';

export const CartView: React.FC = () => {
  const {
    cart,
    savedForLater,
    updateCartQuantity,
    removeFromCart,
    saveForLater,
    moveToCart,
    cartSubtotal,
    cartCount,
    setSelectedProduct,
    setActiveTab,
    setIsCheckoutModalOpen,
    selectedStore,
    showToast,
    products,
    addToCart,
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [recommendationCategory, setRecommendationCategory] = useState('todos');

  const freeShippingThreshold = 50.0;
  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const finalDiscount = discountApplied ? 20.0 : 0;
  const finalSubtotal = Math.max(0, cartSubtotal - finalDiscount);
  const tax = Number((finalSubtotal * 0.16).toFixed(2));
  const estimatedTotal = Number((finalSubtotal + tax).toFixed(2));

  // Current items in cart set
  const cartProductIds = new Set(cart.map((i) => i.product.id));

  // Filtered recommendations to choose from
  const recommendedItems = products.filter((p) => {
    if (cartProductIds.has(p.id)) return false;
    if (recommendationCategory === 'todos') return true;
    return p.categorySlug === recommendationCategory || p.category === recommendationCategory;
  }).slice(0, 8);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    const validCodes = ['EXPRESS20', 'SHOPS20', 'AZON20', 'TIENDA', 'CRISTAL20', 'DESCUENTO20', 'PROMO20'];
    if (validCodes.includes(code)) {
      setDiscountApplied(true);
      showToast('¡Cupón aplicado exitosamente! -$20.00 de descuento', 'success');
    } else {
      showToast('Código promocional inválido. Prueba "EXPRESS20", "SHOPS20" o "TIENDA"', 'warning');
    }
  };

  if (cart.length === 0 && savedForLater.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-xs max-w-xl mx-auto text-center space-y-4">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-[#f3a847] border border-amber-200">
            <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">Tu Carrito de compras está vacío</h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Elige entre nuestros productos más populares y agrégalos con un solo clic para disfrutar de <strong>Envío Gratis</strong> y <strong>Retiro en Tienda</strong>.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              id="empty-cart-catalog-btn"
              onClick={() => setActiveTab('catalog')}
              className="bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-xs transition-transform cursor-pointer"
            >
              Explorar Catálogo Completo
            </button>
            <button
              onClick={() => setActiveTab('deals')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-5 py-2.5 rounded-full text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Ver Ofertas del Día
            </button>
          </div>
        </div>

        {/* Quick Product Chooser for Empty Cart */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="text-base sm:text-lg font-black text-gray-900">
                Elige productos recomendados para tu carrito
              </h3>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setRecommendationCategory(cat.slug)}
                  className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    recommendationCategory === cat.slug
                      ? 'bg-[#131921] text-[#ffd814]'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {recommendedItems.map((prod) => (
              <div 
                key={prod.id}
                className="bg-white border border-gray-200 hover:border-amber-400 rounded-xl p-3 flex flex-col justify-between transition-all hover:shadow-md group"
              >
                <div 
                  onClick={() => setSelectedProduct(prod)}
                  className="cursor-pointer space-y-2"
                >
                  <div className="w-full h-28 sm:h-36 bg-gray-50 rounded-lg p-2 flex items-center justify-center overflow-hidden">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h4 className="text-xs font-bold text-gray-900 line-clamp-2 leading-tight hover:text-[#c7511f]">
                    {prod.title}
                  </h4>
                  <p className="text-sm font-black text-gray-900 font-mono">
                    ${prod.price.toFixed(2)} MXN
                  </p>
                </div>

                <div className="pt-2 mt-2 border-t border-gray-100">
                  <button
                    onClick={() => addToCart(prod, 1)}
                    className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold py-1.5 px-3 rounded-full text-xs transition-transform flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Elegir y Agregar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Left Column: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-xs">
            
            {/* Cart Header */}
            <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
              <h1 className="text-xl sm:text-2xl font-black text-gray-900">Carrito de compras</h1>
              <span className="text-xs text-gray-500 hidden sm:inline">Precio</span>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 mb-6">
              <div className="flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold text-gray-900">
                  {isFreeShipping ? (
                    <span className="text-emerald-800">
                      ¡Felicidades! Tu pedido califica para <strong>Envío GRATIS y Retiro en Tienda</strong>.
                    </span>
                  ) : (
                    <span>
                      Agrega <strong>${(freeShippingThreshold - cartSubtotal).toFixed(2)}</strong> más de productos elegibles para obtener <strong>Envío GRATIS</strong>.
                    </span>
                  )}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            {cart.length === 0 ? (
              <p className="text-sm text-gray-500 py-4 text-center">No hay artículos activos en tu carrito.</p>
            ) : (
              <div className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <div 
                    key={item.product.id + (item.selectedColor || '')} 
                    className="py-4 sm:py-5 flex flex-col sm:flex-row gap-4 justify-between"
                  >
                    {/* Item Image */}
                    <div 
                      onClick={() => setSelectedProduct(item.product)}
                      className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 rounded-lg p-2 border border-gray-100 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 space-y-1.5">
                      <h2 
                        onClick={() => setSelectedProduct(item.product)}
                        className="text-sm sm:text-base font-bold text-gray-900 hover:text-[#c7511f] cursor-pointer leading-snug"
                      >
                        {item.product.title}
                      </h2>

                      <span className="text-xs text-emerald-700 font-semibold block">
                        En stock - Listo para envío inmediato
                      </span>

                      {item.selectedColor && (
                        <span className="text-xs text-gray-600 block">
                          Color: <strong>{item.selectedColor}</strong>
                        </span>
                      )}

                      {item.selectedSize && (
                        <span className="text-xs text-gray-600 block">
                          Talla: <strong>{item.selectedSize}</strong>
                        </span>
                      )}

                      {item.product.isPrime && (
                        <div className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                          Express
                        </div>
                      )}

                      {/* Store Pickup Notice */}
                      <div className="flex items-center gap-1 text-xs text-gray-600 pt-1">
                        <Store className="w-3.5 h-3.5 text-[#f3a847]" />
                        <span>Disponible para retiro hoy en: <strong>{selectedStore.zone}</strong></span>
                      </div>

                      {/* Actions: Quantity, Delete, Save for Later */}
                      <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                        <div className="flex items-center bg-gray-100 border border-gray-300 rounded-md px-2 py-1">
                          <label htmlFor={`cart-qty-${item.product.id}`} className="text-gray-600 mr-1.5 font-medium">
                            Cant:
                          </label>
                          <select
                            id={`cart-qty-${item.product.id}`}
                            value={item.quantity}
                            onChange={(e) => updateCartQuantity(item.product.id, Number(e.target.value))}
                            className="bg-transparent font-bold text-gray-900 focus:outline-none cursor-pointer"
                          >
                            {[1, 2, 3, 4, 5, 10].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </div>

                        <span className="text-gray-300">|</span>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#007185] hover:text-[#c7511f] hover:underline font-medium flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Eliminar</span>
                        </button>

                        <span className="text-gray-300">|</span>

                        <button
                          onClick={() => saveForLater(item.product.id)}
                          className="text-[#007185] hover:text-[#c7511f] hover:underline font-medium flex items-center gap-1"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Guardar para después</span>
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-lg font-black text-gray-900 block">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-xs text-gray-500 block">
                          (${item.product.price.toFixed(2)} c/u)
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Subtotal Summary Line */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 pt-4 flex justify-between items-baseline">
                <span className="text-sm text-gray-600">
                  Subtotal ({cartCount} {cartCount === 1 ? 'producto' : 'productos'}):
                </span>
                <span className="text-xl font-black text-gray-900">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          {/* Interactive "Elegir Más Productos" Selector for Cart */}
          {recommendedItems.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm sm:text-base font-black text-gray-900">
                    Elegir más productos para tu pedido
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {CATEGORIES.slice(0, 5).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setRecommendationCategory(cat.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        recommendationCategory === cat.id
                          ? 'bg-[#131921] text-[#ffd814]'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {recommendedItems.slice(0, 4).map((prod) => (
                  <div
                    key={prod.id}
                    className="border border-gray-200 hover:border-amber-400 rounded-xl p-2.5 flex flex-col justify-between transition-all bg-white hover:shadow-sm"
                  >
                    <div 
                      onClick={() => setSelectedProduct(prod)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <div className="w-full h-24 bg-gray-50 rounded-lg p-1.5 flex items-center justify-center">
                        <img
                          src={prod.images[0]}
                          alt={prod.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h4 className="text-[11px] font-bold text-gray-900 line-clamp-2 leading-tight hover:text-[#c7511f]">
                        {prod.title}
                      </h4>
                      <p className="text-xs font-black text-gray-900 font-mono">
                        ${prod.price.toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="mt-2 w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold py-1 px-2 rounded-lg text-[10px] transition-transform flex items-center justify-center gap-1 cursor-pointer shadow-2xs"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Elegir</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Saved for Later Section */}
          {savedForLater.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-gray-900">
                Guardado para después ({savedForLater.length} {savedForLater.length === 1 ? 'artículo' : 'artículos'})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedForLater.map((item) => (
                  <div key={item.product.id} className="p-3 border border-gray-200 rounded-lg flex gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-16 h-16 object-contain bg-gray-50 rounded p-1"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs font-bold text-gray-900 line-clamp-2">{item.product.title}</h4>
                      <p className="text-sm font-black text-gray-900">${item.product.price.toFixed(2)}</p>
                      <button
                        onClick={() => moveToCart(item.product.id)}
                        className="text-xs text-[#007185] hover:text-[#c7511f] font-semibold underline block"
                      >
                        Mover al carrito
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Checkout Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-sm space-y-4 sticky top-20">
            
            {/* Subtotal */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-base text-gray-700">Subtotal ({cartCount} items):</span>
                <span className="text-2xl font-black text-gray-900">${cartSubtotal.toFixed(2)}</span>
              </div>
              {discountApplied && (
                <div className="flex items-baseline justify-between text-xs text-emerald-700 font-bold mt-1">
                  <span>Descuento Cupón:</span>
                  <span>-$20.00</span>
                </div>
              )}
              <div className="flex items-baseline justify-between text-xs text-gray-500 mt-1">
                <span>IVA Estimado (16%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex items-baseline justify-between text-lg font-black text-gray-900 mt-2 pt-2 border-t border-gray-100">
                <span>Total Estimado:</span>
                <span className="text-2xl text-[#b12704]">${estimatedTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="pt-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Código (ej. EXPRESS20, TIENDA)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-2 py-1.5 text-xs uppercase border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#f3a847]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                >
                  Aplicar
                </button>
              </div>
            </form>

            {/* Proceed to Checkout Button */}
            <button
              id="cart-proceed-checkout-btn"
              disabled={cart.length === 0}
              onClick={() => setIsCheckoutModalOpen(true)}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] disabled:bg-gray-200 disabled:text-gray-400 text-gray-950 font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Proceder al Pago</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Benefits Highlight */}
            <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-xs text-gray-600 border border-gray-100">
              <div className="flex items-center gap-2 text-gray-800 font-medium">
                <Store className="w-4 h-4 text-[#f3a847] shrink-0" />
                <span>Retiro en Tienda shopsespress: <strong>¡Sin costo de envío!</strong></span>
              </div>
              <div className="flex items-center gap-2 text-gray-800 font-medium">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Rastreo satelital en vivo hasta que llegue</span>
              </div>
              <div className="flex items-center gap-2 text-gray-800 font-medium">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Garantía de reembolso total de 30 días</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
