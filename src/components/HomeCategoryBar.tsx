import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Grid, 
  Headphones, 
  Laptop, 
  Smartphone, 
  Home, 
  Gamepad2, 
  BookOpen, 
  Tag, 
  ArrowRight, 
  SlidersHorizontal, 
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { CategoryItem } from '../types';

interface HomeCategoryBarProps {
  selectedHomeCategory: string;
  onSelectCategory: (slug: string) => void;
}

export const HomeCategoryBar: React.FC<HomeCategoryBarProps> = ({
  selectedHomeCategory,
  onSelectCategory,
}) => {
  const { categories, products, setActiveTab, setSelectedCategory } = useStore();

  // Calculate product counts per category
  const countsBySlug = React.useMemo(() => {
    const map: Record<string, number> = {
      todos: products.length,
    };
    products.forEach((p) => {
      map[p.categorySlug] = (map[p.categorySlug] || 0) + 1;
    });
    return map;
  }, [products]);

  // Helper for category icons
  const getCategoryIcon = (slug: string, className = 'w-4 h-4') => {
    switch (slug) {
      case 'todos':
        return <Grid className={className} />;
      case 'electronica':
        return <Headphones className={className} />;
      case 'computacion':
        return <Laptop className={className} />;
      case 'smartphones':
        return <Smartphone className={className} />;
      case 'hogar':
        return <Home className={className} />;
      case 'videojuegos':
        return <Gamepad2 className={className} />;
      case 'libros':
        return <BookOpen className={className} />;
      default:
        return <Tag className={className} />;
    }
  };

  const handleCardClick = (cat: CategoryItem) => {
    onSelectCategory(cat.slug);
  };

  const handleGoToFullCatalog = (slug: string) => {
    setSelectedCategory(slug);
    setActiveTab('catalog');
  };

  const nonTodosCategories = categories.filter((c) => c.slug !== 'todos');

  return (
    <div className="space-y-6">
      {/* 1. VISUAL CATEGORY CARDS (Comprar por Categoría) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-gray-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-100 text-amber-800">
                <Tag className="w-4 h-4 stroke-[2.5]" />
              </span>
              <h2 className="text-base sm:text-lg font-black text-gray-900 tracking-tight">
                Comprar por Departamentos y Categorías
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Haz clic en cualquier categoría para filtrar los productos en tiempo real o explorar su catálogo completo
            </p>
          </div>

          <button
            id="home-view-all-departments-btn"
            onClick={() => {
              setSelectedCategory('todos');
              setActiveTab('catalog');
            }}
            className="self-start sm:self-auto text-xs font-bold text-[#007185] hover:text-[#c7511f] flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Ver todos los departamentos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Category Cards Carousel / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {nonTodosCategories.map((cat) => {
            const count = countsBySlug[cat.slug] || 0;
            const isSelected = selectedHomeCategory === cat.slug;

            return (
              <div
                key={cat.id}
                id={`home-cat-card-${cat.slug}`}
                onClick={() => handleCardClick(cat)}
                className={`group relative rounded-xl border p-2.5 sm:p-3 cursor-pointer transition-all flex flex-col justify-between overflow-hidden text-left ${
                  isSelected
                    ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-400 shadow-sm'
                    : 'bg-gray-50/70 hover:bg-white border-gray-200 hover:border-amber-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Category Image Thumbnail */}
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-white mb-2.5 relative border border-gray-100">
                    <img
                      src={cat.bannerImage}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Floating icon badge */}
                    <div className="absolute bottom-1.5 left-1.5 p-1 rounded-md bg-black/60 backdrop-blur-xs text-white">
                      {getCategoryIcon(cat.slug, 'w-3.5 h-3.5 text-amber-300')}
                    </div>

                    {/* Stock Count Pill */}
                    <div className="absolute top-1.5 right-1.5">
                      <span className="bg-white/90 text-gray-900 text-[10px] font-black px-1.5 py-0.5 rounded shadow-xs">
                        {count} art.
                      </span>
                    </div>
                  </div>

                  {/* Category Name */}
                  <h3 className={`font-black text-xs sm:text-sm line-clamp-2 leading-tight ${
                    isSelected ? 'text-amber-950' : 'text-gray-900 group-hover:text-[#c7511f]'
                  }`}>
                    {cat.name}
                  </h3>

                  {/* Subcategories preview tags */}
                  <p className="text-[10px] text-gray-500 mt-1 line-clamp-1">
                    {cat.subcategories.slice(0, 2).join(' • ')}
                  </p>
                </div>

                {/* Card Action status */}
                <div className="mt-2.5 pt-2 border-t border-gray-200/60 flex items-center justify-between">
                  <span className={`text-[11px] font-bold ${
                    isSelected ? 'text-[#c7511f]' : 'text-[#007185] group-hover:text-[#c7511f]'
                  }`}>
                    {isSelected ? '✓ Seleccionada' : 'Elegir'}
                  </span>
                  <ArrowRight className={`w-3 h-3 ${
                    isSelected ? 'text-[#c7511f]' : 'text-gray-400 group-hover:text-[#c7511f] group-hover:translate-x-0.5'
                  } transition-transform`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. INTERACTIVE CATEGORY FILTER PILLS BAR */}
      <div className="bg-white rounded-2xl border border-gray-200 p-3 sm:p-4 shadow-xs">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-gray-600">
              Filtrar por Departamento:
            </span>
            {selectedHomeCategory !== 'todos' && (
              <span className="bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-amber-700" />
                <span>Filtrando por categoría</span>
              </span>
            )}
          </div>

          {selectedHomeCategory !== 'todos' && (
            <button
              onClick={() => onSelectCategory('todos')}
              className="text-xs font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Mostrar todos ({products.length})</span>
            </button>
          )}
        </div>

        {/* Scrollable Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {/* "Todos los Departamentos" Pill */}
          <button
            id="home-pill-todos"
            onClick={() => onSelectCategory('todos')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedHomeCategory === 'todos'
                ? 'bg-[#232f3e] text-white shadow-sm ring-2 ring-[#f3a847]'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
            }`}
          >
            <Grid className={`w-3.5 h-3.5 ${selectedHomeCategory === 'todos' ? 'text-[#f3a847]' : 'text-gray-500'}`} />
            <span>Todos los Productos</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ml-0.5 ${
              selectedHomeCategory === 'todos' ? 'bg-[#f3a847] text-gray-950' : 'bg-gray-200 text-gray-700'
            }`}>
              {products.length}
            </span>
          </button>

          {/* Individual Category Pills */}
          {nonTodosCategories.map((cat) => {
            const count = countsBySlug[cat.slug] || 0;
            const isSelected = selectedHomeCategory === cat.slug;

            return (
              <button
                key={cat.id}
                id={`home-pill-${cat.slug}`}
                onClick={() => onSelectCategory(cat.slug)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#232f3e] text-white shadow-sm ring-2 ring-[#f3a847]'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                }`}
              >
                {getCategoryIcon(cat.slug, `w-3.5 h-3.5 ${isSelected ? 'text-[#f3a847]' : 'text-gray-500'}`)}
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ml-0.5 ${
                  isSelected ? 'bg-[#f3a847] text-gray-950' : 'bg-gray-200 text-gray-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
