import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { 
  Filter, 
  Star, 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  Store, 
  Truck,
  Check
} from 'lucide-react';

export const CatalogView: React.FC = () => {
  const {
    products,
    categories,
    searchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedPriceRange,
    setSelectedPriceRange,
    minRating,
    setMinRating,
    onlyPrime,
    setOnlyPrime,
    onlyStorePickup,
    setOnlyStorePickup,
    sortBy,
    setSortBy,
    selectedStore,
  } = useStore();

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesBrand = p.brand.toLowerCase().includes(q);
          const matchesCategory = p.category.toLowerCase().includes(q);
          if (!matchesTitle && !matchesBrand && !matchesCategory) return false;
        }

        // Category Filter
        if (selectedCategory !== 'todos' && p.categorySlug !== selectedCategory) {
          return false;
        }

        // Price Filter
        if (p.price > selectedPriceRange[1] || p.price < selectedPriceRange[0]) {
          return false;
        }

        // Rating Filter
        if (minRating > 0 && p.rating < minRating) {
          return false;
        }

        // Prime Only
        if (onlyPrime && !p.isPrime) {
          return false;
        }

        // Store Pickup Only
        if (onlyStorePickup && !p.availableForStorePickup) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'best_seller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        return 0; // featured default
      });
  }, [products, searchQuery, selectedCategory, selectedPriceRange, minRating, onlyPrime, onlyStorePickup, sortBy]);

  const currentCategoryName = categories.find((c) => c.slug === selectedCategory)?.name || 'Todos los departamentos';

  const resetFilters = () => {
    setSelectedCategory('todos');
    setSelectedPriceRange([0, 2000]);
    setMinRating(0);
    setOnlyPrime(false);
    setOnlyStorePickup(false);
    setSortBy('featured');
  };

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-6 py-6">
      
      {/* Top Banner / Results Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-gray-500 font-medium">Resultados para</span>
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">
            {searchQuery ? `"${searchQuery}" en ` : ''}{currentCategoryName}
          </h1>
          <span className="text-xs text-gray-500">
            1-{filteredProducts.length} de {filteredProducts.length} resultados disponibles
          </span>
        </div>

        {/* Sort By Dropdown */}
        <div className="flex items-center gap-2">
          <label htmlFor="catalog-sort-select" className="text-xs font-medium text-gray-600 whitespace-nowrap">
            Ordenar por:
          </label>
          <select
            id="catalog-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#f3a847] cursor-pointer"
          >
            <option value="featured">Destacados</option>
            <option value="price_asc">Precio: de menor a mayor</option>
            <option value="price_desc">Precio: de mayor a menor</option>
            <option value="rating">Mejor valorados</option>
            <option value="best_seller">Los más vendidos</option>
          </select>
        </div>
      </div>

      {/* Main Catalog Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Filter Sidebar (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-xs space-y-5">
            
            <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
              <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-gray-700" />
                Filtros
              </span>
              <button
                onClick={resetFilters}
                className="text-xs text-[#007185] hover:text-[#c7511f] hover:underline flex items-center gap-1 font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restablecer</span>
              </button>
            </div>

            {/* Express & Store Pickup Quick Toggles */}
            <div className="space-y-2.5">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-900">
                <input
                  type="checkbox"
                  checked={onlyPrime}
                  onChange={(e) => setOnlyPrime(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                  Express
                </span>
                <span>Entrega Express Mañana</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-900">
                <input
                  type="checkbox"
                  checked={onlyStorePickup}
                  onChange={(e) => setOnlyStorePickup(e.target.checked)}
                  className="rounded text-[#e77600] focus:ring-[#e77600]"
                />
                <Store className="w-3.5 h-3.5 text-[#f3a847]" />
                <span>Retiro en Tienda Hoy</span>
              </label>
            </div>

            <hr className="border-gray-200" />

            {/* Department / Category Filter */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-600 mb-2">Departamento</h3>
              <div className="space-y-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left py-1 px-2 rounded-md transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-amber-50 text-[#c7511f] font-bold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Price Filter Slider */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-600 mb-2">Precio Máximo</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min={50}
                  max={2000}
                  step={50}
                  value={selectedPriceRange[1]}
                  onChange={(e) => setSelectedPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-[#e77600] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-gray-900">
                  <span>Hasta ${selectedPriceRange[1]} USD</span>
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Star Rating Filter */}
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-600 mb-2">Opinión del Cliente</h3>
              <div className="space-y-1.5 text-xs">
                {[4, 3, 2, 1].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                    className={`w-full flex items-center gap-2 py-1 px-2 rounded-md transition-colors ${
                      minRating === stars ? 'bg-amber-50 font-bold' : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < stars ? 'fill-amber-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-700 font-medium">y más</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Product Grid (9 cols) */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center space-y-3">
              <p className="text-base font-bold text-gray-900">No encontramos productos que coincidan con los filtros.</p>
              <p className="text-xs text-gray-500">Prueba ajustando los términos de búsqueda o eliminando algunos filtros.</p>
              <button
                onClick={resetFilters}
                className="bg-[#ffd814] text-gray-950 font-bold px-4 py-2 rounded-full text-xs"
              >
                Limpiar todos los filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
