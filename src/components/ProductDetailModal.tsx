import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Truck, 
  Store, 
  Check, 
  ShoppingCart, 
  Zap, 
  Heart, 
  Share2, 
  MapPin,
  Clock,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    selectedStore,
    setIsStoreModalOpen,
    setIsCheckoutModalOpen,
    showToast,
  } = useStore();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    selectedProduct?.colorVariants?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    selectedProduct?.sizeVariants?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState<'delivery' | 'pickup'>('pickup');

  if (!selectedProduct) return null;

  const isFavorite = wishlist.includes(selectedProduct.id);

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity, selectedColor, selectedSize);
    setSelectedProduct(null);
    setIsCheckoutModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white text-gray-900 w-full max-w-6xl max-h-[94vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header Bar */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-xs border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between z-20">
          <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
            <span>Inicio</span>
            <span>&gt;</span>
            <span className="font-semibold text-gray-800">{selectedProduct.category}</span>
            <span>&gt;</span>
            <span className="truncate max-w-[200px] sm:max-w-md text-gray-600">{selectedProduct.brand}</span>
          </div>

          <button
            id="close-product-modal-btn"
            onClick={() => setSelectedProduct(null)}
            className="p-1.5 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body: 3 Columns Grid (Images, Main Info, Buy Box) */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Column: Image Gallery (4 cols) */}
          <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-3">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible no-scrollbar shrink-0">
              {selectedProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg border-2 p-1 bg-gray-50 flex items-center justify-center transition-all ${
                    selectedImageIdx === idx ? 'border-[#f3a847] shadow-md ring-2 ring-amber-200' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>

            {/* Main Featured Image */}
            <div className="flex-1 aspect-square bg-[#fafafa] rounded-xl border border-gray-200 p-4 sm:p-6 flex items-center justify-center relative overflow-hidden group">
              <img
                src={selectedProduct.images[selectedImageIdx] || selectedProduct.images[0]}
                alt={selectedProduct.title}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Badges on main image */}
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                {selectedProduct.isPrime && (
                  <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                    EXPRESS
                  </span>
                )}
                {selectedProduct.discountPercent && (
                  <span className="bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded shadow">
                    -{selectedProduct.discountPercent}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Middle Column: Details, Specifications, Features (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="text-xs text-[#007185] font-bold uppercase tracking-wider mb-1">
                Visita la tienda de {selectedProduct.brand}
              </p>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                {selectedProduct.title}
              </h1>
            </div>

            {/* Rating Stars & Badges */}
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(selectedProduct.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : i < selectedProduct.rating
                        ? 'fill-amber-200 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#007185] hover:underline cursor-pointer">
                {selectedProduct.rating} de 5
              </span>
              <span className="text-xs text-gray-400">
                • {selectedProduct.reviewCount.toLocaleString()} calificaciones globales
              </span>
            </div>

            {/* Price Box */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                {selectedProduct.discountPercent && (
                  <span className="text-red-600 text-xl font-light">
                    -{selectedProduct.discountPercent}%
                  </span>
                )}
                <div className="flex items-start text-gray-900 font-bold">
                  <span className="text-sm mt-1">$</span>
                  <span className="text-3xl font-black">{Math.floor(selectedProduct.price)}</span>
                  <span className="text-sm mt-1">
                    {((selectedProduct.price % 1) * 100).toFixed(0).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {selectedProduct.originalPrice && (
                <p className="text-xs text-gray-500">
                  Precio de lista recomendado:{' '}
                  <span className="line-through">${selectedProduct.originalPrice.toFixed(2)}</span>
                </p>
              )}
              <p className="text-xs text-gray-600 font-medium">Todos los precios incluyen IVA.</p>
            </div>

            {/* Color Selector */}
            {selectedProduct.colorVariants && selectedProduct.colorVariants.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-700 font-medium">
                  Color: <strong>{selectedColor}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.colorVariants.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        selectedColor === color
                          ? 'border-[#e77600] bg-amber-50/60 text-gray-950 ring-1 ring-[#e77600]'
                          : 'border-gray-200 hover:border-gray-400 text-gray-800'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {selectedProduct.sizeVariants && selectedProduct.sizeVariants.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-700 font-medium">
                  Talla: <strong>{selectedSize}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizeVariants.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        selectedSize === size
                          ? 'border-[#e77600] bg-amber-50/60 text-gray-950 ring-1 ring-[#e77600]'
                          : 'border-gray-200 hover:border-gray-400 text-gray-800'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bullet Points */}
            <div className="space-y-2 pt-3 border-t border-gray-100">
              <h2 className="font-bold text-sm text-gray-900">Acerca de este artículo</h2>
              <ul className="space-y-1.5 text-xs text-gray-700 list-disc pl-4">
                {selectedProduct.features.map((feat, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications */}
            <div className="space-y-2 pt-3 border-t border-gray-100">
              <h2 className="font-bold text-sm text-gray-900">Especificaciones Técnicas</h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                {Object.entries(selectedProduct.specifications).map(([key, val]) => (
                  <div key={key} className="flex flex-col border-b border-gray-100 pb-1">
                    <span className="text-gray-500 text-[11px] font-medium">{key}</span>
                    <span className="text-gray-900 font-semibold">{val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Amazon Buy Box (3 cols) */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-300 rounded-xl p-4 sm:p-5 shadow-sm space-y-4 sticky top-16">
              
              {/* Price in Buy Box */}
              <div>
                <span className="text-2xl font-black text-gray-900">
                  ${selectedProduct.price.toFixed(2)}
                </span>
                <span className="text-xs text-gray-500 block">Envío y recogida GRATIS</span>
              </div>

              {/* Delivery Options Selector */}
              <div className="space-y-2 bg-gray-50 p-2.5 rounded-lg border border-gray-200 text-xs">
                <p className="font-bold text-gray-900 text-xs flex items-center gap-1.5">
                  <span>Selecciona cómo recibirlo:</span>
                </p>

                {/* Option 1: Retiro en Tienda (Highlighted) */}
                <label className={`flex items-start gap-2 p-2 rounded-md cursor-pointer border transition-colors ${
                  deliveryMode === 'pickup' ? 'bg-amber-50/80 border-[#e77600]' : 'bg-white border-gray-200'
                }`}>
                  <input
                    type="radio"
                    name="modal_delivery_mode"
                    checked={deliveryMode === 'pickup'}
                    onChange={() => setDeliveryMode('pickup')}
                    className="mt-0.5 text-[#e77600] focus:ring-[#e77600]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-[#e77600]" />
                        Recoger en Tienda shopsespress
                      </span>
                      <span className="text-[10px] font-black text-emerald-700 uppercase bg-emerald-100 px-1.5 py-0.2 rounded">
                        Gratis
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 mt-0.5 leading-tight">
                      ¡Listo hoy en <strong>2 horas</strong> en <strong>{selectedStore.zone}</strong>!
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsStoreModalOpen(true);
                      }}
                      className="text-[10px] text-[#007185] hover:underline font-semibold mt-1 block"
                    >
                      Cambiar sucursal ({selectedStore.name.slice(0, 20)}...)
                    </button>
                  </div>
                </label>

                {/* Option 2: Envío a Domicilio */}
                <label className={`flex items-start gap-2 p-2 rounded-md cursor-pointer border transition-colors ${
                  deliveryMode === 'delivery' ? 'bg-amber-50/80 border-[#e77600]' : 'bg-white border-gray-200'
                }`}>
                  <input
                    type="radio"
                    name="modal_delivery_mode"
                    checked={deliveryMode === 'delivery'}
                    onChange={() => setDeliveryMode('delivery')}
                    className="mt-0.5 text-[#e77600] focus:ring-[#e77600]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-blue-600" />
                        Envío a Domicilio
                      </span>
                      <span className="text-[10px] font-black text-emerald-700 uppercase bg-emerald-100 px-1.5 py-0.2 rounded">
                        Express
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 mt-0.5 leading-tight">
                      Entrega garantizada mañana antes de las 18:00 hrs.
                    </p>
                  </div>
                </label>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Disponible en stock ({selectedProduct.stockCount} piezas)</span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="modal-qty-select" className="font-medium text-gray-700">
                  Cantidad:
                </label>
                <select
                  id="modal-qty-select"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="bg-gray-100 border border-gray-300 rounded-lg px-3 py-1 font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#e77600]"
                >
                  {[1, 2, 3, 4, 5, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'unidad' : 'unidades'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  id="modal-add-to-cart-btn"
                  onClick={() => addToCart(selectedProduct, quantity, selectedColor, selectedSize)}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] text-gray-950 font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Agregar al Carrito</span>
                </button>

                <button
                  id="modal-buy-now-btn"
                  onClick={handleBuyNow}
                  className="w-full bg-[#ffa41c] hover:bg-[#fa8900] active:bg-[#e07b00] text-gray-950 font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-gray-950" />
                  <span>Comprar Ahora (1-Clic)</span>
                </button>
              </div>

              {/* Wishlist and Share */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className="text-[#007185] hover:text-[#c7511f] font-medium flex items-center gap-1"
                >
                  <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{isFavorite ? 'En Lista de Deseos' : 'Agregar a Lista'}</span>
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast('¡Enlace del producto copiado al portapapeles!', 'info');
                  }}
                  className="text-gray-500 hover:text-gray-800 flex items-center gap-1"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Compartir</span>
                </button>
              </div>

              {/* Security & Seller Details */}
              <div className="bg-gray-50 rounded-lg p-3 text-[11px] text-gray-600 space-y-1.5 border border-gray-100">
                <div className="flex items-center gap-1.5 text-gray-800 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Transacción 100% Segura y Encriptada</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Enviado por:</span>
                  <span className="font-semibold text-gray-800">shopsespress Logística</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vendido por:</span>
                  <span className="font-semibold text-gray-800">{selectedProduct.brand} Tienda Oficial</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 pt-1">
                  <RotateCcw className="w-3 h-3 text-gray-400" />
                  <span>Devolución gratuita durante 30 días</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Customer Reviews Section */}
        <div className="bg-gray-50 border-t border-gray-200 p-4 sm:p-6 mt-4">
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Opiniones de Clientes Verificados</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProduct.reviews.map((rev) => (
                <div key={rev.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
                        {rev.userName.charAt(0)}
                      </div>
                      <span className="font-bold text-xs text-gray-900">{rev.userName}</span>
                    </div>
                    <span className="text-[11px] text-gray-400">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="font-bold text-xs text-gray-900">{rev.title}</span>
                  </div>

                  {rev.verifiedPurchase && (
                    <span className="text-[10px] font-bold text-[#c7511f] flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Compra verificada (Retiro en Tienda)
                    </span>
                  )}

                  <p className="text-xs text-gray-700 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
