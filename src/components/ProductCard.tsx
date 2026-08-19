import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, Heart, ShoppingCart, Store, Check, Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    setSelectedProduct, 
    addToCart, 
    updateCartQuantity, 
    removeFromCart, 
    cart, 
    wishlist, 
    toggleWishlist, 
    selectedStore,
    setIsCartDrawerOpen 
  } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const isFavorite = wishlist.includes(product.id);
  const cartItem = cart.find((i) => i.product.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const handleIncrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartItem) {
      updateCartQuantity(product.id, cartItem.quantity + 1);
    } else {
      addToCart(product, 1);
    }
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartItem) {
      if (cartItem.quantity <= 1) {
        removeFromCart(product.id);
      } else {
        updateCartQuantity(product.id, cartItem.quantity - 1);
      }
    }
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="bg-white rounded-lg sm:rounded-xl border border-gray-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group relative"
    >
      {/* Wishlist Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute top-1.5 right-1.5 z-10 p-1.5 rounded-full bg-white/90 hover:bg-white text-gray-400 hover:text-red-500 shadow-xs transition-colors"
        aria-label="Guardar en lista de deseos"
      >
        <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
      </button>

      {/* Top Badges */}
      <div className="absolute top-1.5 left-1.5 z-10 flex flex-col gap-0.5 items-start">
        {product.isAmazonChoice && (
          <span className="bg-[#232f3e] text-white text-[8px] sm:text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
            Choice <span className="text-[#f3a847]">express</span>
          </span>
        )}
        {product.isBestSeller && !product.isAmazonChoice && (
          <span className="bg-[#e67a00] text-white text-[8px] sm:text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
            #1 Más Vendido
          </span>
        )}
        {product.discountPercent && product.discountPercent > 0 && (
          <span className="bg-red-600 text-white text-[8px] sm:text-[9px] font-black px-1.5 py-0.2 rounded">
            -{product.discountPercent}%
          </span>
        )}
      </div>

      {/* Product Image Area */}
      <div 
        onClick={() => setSelectedProduct(product)}
        className="cursor-pointer aspect-square bg-[#f8f9fa] p-2.5 sm:p-3 flex items-center justify-center overflow-hidden relative"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Quick Cart Floating Button on Hover/Mobile */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute bottom-1.5 right-1.5 p-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-90 text-gray-950 shadow-md transition-all sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
          title="Agregar rápido al carrito"
          aria-label={`Agregar ${product.title} al carrito`}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand */}
          <span className="text-[9px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-0.5">
            {product.brand}
          </span>

          {/* Title */}
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="font-medium text-xs text-gray-900 line-clamp-2 hover:text-[#c7511f] cursor-pointer transition-colors leading-snug mb-1"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Stars & Reviews */}
          <div className="flex items-center gap-1 mb-1.5 flex-wrap">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : i < product.rating
                      ? 'fill-amber-200 text-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] sm:text-[11px] text-[#007185] font-semibold hover:underline cursor-pointer">
              {product.rating}
            </span>
            <span className="text-[9px] sm:text-[10px] text-gray-400">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          {/* Price Block */}
          <div className="mb-1.5">
            <div className="flex items-baseline gap-1.5">
              <div className="flex items-start text-gray-900 font-bold">
                <span className="text-[10px] mt-0.5">$</span>
                <span className="text-base sm:text-lg font-black tracking-tight">
                  {Math.floor(product.price)}
                </span>
                <span className="text-[10px] mt-0.5">
                  {((product.price % 1) * 100).toFixed(0).padStart(2, '0')}
                </span>
              </div>

              {product.originalPrice && (
                <span className="text-[10px] text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Express Badge */}
            {product.isPrime && (
              <div className="flex items-center gap-1 mt-0.5">
                <span className="bg-emerald-600 text-white text-[8px] font-black px-1 py-0.2 rounded uppercase tracking-wider">
                  Express
                </span>
                <span className="text-[10px] text-gray-600 font-medium">
                  GRATIS
                </span>
              </div>
            )}
          </div>

          {/* Delivery & Store Pickup Highlight */}
          <div className="space-y-0.5 text-[10px] text-gray-600 mb-2 border-t border-gray-100 pt-1.5">
            <div className="flex items-center gap-1 text-emerald-700 font-medium truncate">
              <Check className="w-3 h-3 text-emerald-600 shrink-0" />
              <span className="truncate">Llega mañana</span>
            </div>
            {product.availableForStorePickup && (
              <div className="flex items-center gap-1 text-gray-700 truncate">
                <Store className="w-3 h-3 text-[#f3a847] shrink-0" />
                <span className="truncate">Retiro en <strong>2h</strong> ({selectedStore.zone})</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons: Add to Cart or Stepper if Already in Cart */}
        <div className="pt-1">
          {cartItem ? (
            <div className="flex items-center justify-between bg-amber-50 border border-amber-300 rounded-full p-0.5 shadow-2xs">
              <button
                type="button"
                id={`decrease-cart-card-${product.id}`}
                onClick={handleDecrease}
                className="w-6 h-6 rounded-full bg-white hover:bg-amber-100 text-gray-800 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                title="Quitar una unidad"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-3 h-3" />
              </button>

              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(true)}
                className="px-1.5 text-[10px] font-black text-gray-900 hover:text-[#c7511f] flex items-center gap-1 cursor-pointer"
                title="Ver en carrito"
              >
                <span>{cartItem.quantity}</span>
                <span className="text-[9px] text-gray-500 font-semibold hidden xs:inline">en carrito</span>
              </button>

              <button
                type="button"
                id={`increase-cart-card-${product.id}`}
                onClick={handleIncrease}
                className="w-6 h-6 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 flex items-center justify-center font-bold shadow-xs transition-transform cursor-pointer"
                title="Agregar otra unidad"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAddToCart}
              className={`w-full font-bold py-1.5 px-2 rounded-full text-[11px] transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer ${
                justAdded 
                  ? 'bg-emerald-600 text-white shadow-emerald-200' 
                  : 'bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] text-gray-950'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                  <span>¡Agregado!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3 h-3" />
                  <span>Agregar al Carrito</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
