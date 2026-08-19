import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronLeft, ChevronRight, Truck, Sparkles, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { heroBanners, setSelectedCategory, setActiveTab } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Filter active banners or fallback to all banners if all are turned off
  const visibleBanners = heroBanners.filter((b) => b.active).length > 0
    ? heroBanners.filter((b) => b.active)
    : heroBanners;

  useEffect(() => {
    if (visibleBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % visibleBanners.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [visibleBanners.length]);

  // Clamp currentSlide if visibleBanners length changes
  const activeSlideIndex = currentSlide >= visibleBanners.length ? 0 : currentSlide;

  const prevSlide = () => {
    if (visibleBanners.length <= 1) return;
    setCurrentSlide((prev) => (prev - 1 + visibleBanners.length) % visibleBanners.length);
  };

  const nextSlide = () => {
    if (visibleBanners.length <= 1) return;
    setCurrentSlide((prev) => (prev + 1) % visibleBanners.length);
  };

  const fallbackBanner = {
    id: 'default-hero',
    title: 'Bienvenido a shopsespress',
    subtitle: 'Encuentra las mejores ofertas, envíos rápidos y retiro en sucursales en todo el país.',
    badge: 'TIENDA OFICIAL',
    ctaText: 'Ver Productos',
    categorySlug: 'todos',
    targetTab: 'catalog',
    bgGradient: 'from-[#002f6c] via-[#004b93] to-[#131921]',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80',
    active: true,
    discountBadge: 'Envíos Rápidos',
  };

  const banner = visibleBanners[activeSlideIndex] || heroBanners[0] || fallbackBanner;

  const handleCtaClick = () => {
    if (banner.categorySlug && banner.categorySlug !== 'todos') {
      setSelectedCategory(banner.categorySlug);
    } else {
      setSelectedCategory('todos');
    }
    setActiveTab(banner.targetTab || 'catalog');
  };

  return (
    <div className="relative w-full overflow-hidden select-none bg-gradient-to-b from-[#131921] to-[#e3e6e6]">
      {/* Banner Container */}
      <div className={`relative min-h-[340px] sm:min-h-[400px] md:min-h-[460px] bg-gradient-to-r ${banner.bgGradient || 'from-[#002f6c] via-[#004b93] to-[#131921]'} transition-all duration-700 flex items-center`}>
        
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 opacity-25 mix-blend-overlay">
          <img
            src={banner.imageUrl}
            alt="Hero background"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content Box */}
        <div className="relative max-w-[1500px] mx-auto px-4 sm:px-8 py-10 w-full flex flex-col md:flex-row items-center justify-between gap-8 z-10">
          
          <div className="max-w-2xl text-white space-y-3 sm:space-y-4">
            {/* Badges row */}
            <div className="flex items-center gap-2 flex-wrap">
              {banner.badge && (
                <div className="inline-flex items-center gap-1.5 bg-[#f3a847] text-gray-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{banner.badge}</span>
                </div>
              )}
              {banner.discountBadge && (
                <div className="inline-flex items-center gap-1 bg-red-600 text-white px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md">
                  <span>{banner.discountBadge}</span>
                </div>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight drop-shadow-md text-balance">
              {banner.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-200 font-normal leading-relaxed drop-shadow">
              {banner.subtitle}
            </p>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                id={`hero-cta-btn-${activeSlideIndex}`}
                onClick={handleCtaClick}
                className="bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold px-6 py-3 rounded-xl text-sm sm:text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                <span>{banner.ctaText || 'Explorar Ahora'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-track-btn"
                onClick={() => setActiveTab('tracking')}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold px-4 py-3 rounded-xl text-sm sm:text-base backdrop-blur-xs transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Truck className="w-4 h-4 text-[#f3a847]" />
                <span>Rastrear Mi Paquete</span>
              </button>
            </div>

            {/* Mini Trust Highlights */}
            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-gray-300 font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#f3a847]" />
                Recogida express en 2 hrs
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Garantía shopsespress 100% segura
              </span>
            </div>
          </div>

          {/* Featured Image Card on Desktop */}
          <div className="hidden md:flex shrink-0 w-80 lg:w-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 transform rotate-1 hover:rotate-0 transition-transform duration-300 bg-gray-900">
            <img
              src={banner.imageUrl}
              alt={banner.title}
              className="w-full h-64 object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>

        {/* Carousel Prev/Next Arrows */}
        {visibleBanners.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full border border-white/20 backdrop-blur-xs transition-colors z-20 cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full border border-white/20 backdrop-blur-xs transition-colors z-20 cursor-pointer"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Bottom Carousel Dots */}
        {visibleBanners.length > 1 && (
          <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {visibleBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlideIndex === idx ? 'w-8 bg-[#f3a847]' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        )}

      </div>

      {/* Subtle Gradient Fade to Content */}
      <div className="h-16 sm:h-24 bg-gradient-to-t from-[#eaeded] to-transparent -mt-16 sm:-mt-24 relative z-10 pointer-events-none" />
    </div>
  );
};
