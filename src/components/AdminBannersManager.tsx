import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { HeroBannerItem, PromoCardBannerItem } from '../types';
import { BANNER_GRADIENT_PRESETS, PRESET_IMAGE_SUGGESTIONS } from '../data/banners';
import {
  Sparkles,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Image as ImageIcon,
  Check,
  X,
  Save,
  Palette,
  Layout,
  Tag,
  Copy,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sliders,
  Layers,
  ArrowRight,
  ShoppingBag,
  AlertTriangle
} from 'lucide-react';

export const AdminBannersManager: React.FC = () => {
  const {
    heroBanners,
    addHeroBanner,
    updateHeroBanner,
    deleteHeroBanner,
    moveHeroBanner,
    toggleHeroBannerActive,
    resetHeroBannersToDefault,
    clearAllHeroBanners,
    promoBanners,
    addPromoBanner,
    updatePromoBanner,
    deletePromoBanner,
    togglePromoBannerActive,
    resetPromoBannersToDefault,
    categories,
    setActiveTab,
    setSelectedCategory,
  } = useStore();

  const [activeTabMode, setActiveTabMode] = useState<'hero' | 'promos'>('hero');
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [editingHeroBannerId, setEditingHeroBannerId] = useState<string | null>(null);

  // In-App Confirmation Modal States (eliminates iframe-blocked window.confirm/alert)
  const [bannerToDelete, setBannerToDelete] = useState<HeroBannerItem | null>(null);
  const [promoToDelete, setPromoToDelete] = useState<PromoCardBannerItem | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isClearAllConfirmOpen, setIsClearAllConfirmOpen] = useState(false);

  // Form State for Hero Banner Modal
  const [heroFormData, setHeroFormData] = useState<Omit<HeroBannerItem, 'id' | 'order'>>({
    title: '',
    subtitle: '',
    badge: 'OFERTA ESPECIAL',
    ctaText: 'Ver Promociones',
    categorySlug: 'todos',
    targetTab: 'catalog',
    bgGradient: 'from-[#002f6c] via-[#004b93] to-[#131921]',
    imageUrl: PRESET_IMAGE_SUGGESTIONS[0].url,
    active: true,
    discountBadge: 'Hasta 40% OFF',
  });

  // Form State for Promo Banner Modal
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [editingPromoId, setEditingPromoId] = useState<string | null>(null);
  const [promoFormData, setPromoFormData] = useState<Omit<PromoCardBannerItem, 'id' | 'order'>>({
    title: '',
    subtitle: '',
    badge: 'DESTACADO',
    buttonText: 'Explorar',
    imageUrl: PRESET_IMAGE_SUGGESTIONS[5].url,
    categorySlug: 'todos',
    targetTab: 'catalog',
    bgAccentColor: 'bg-blue-600',
    active: true,
  });

  // Simulator state
  const [previewSlideIndex, setPreviewSlideIndex] = useState(0);

  const activeHeroBanners = heroBanners.filter((b) => b.active);
  const currentPreviewBanner = activeHeroBanners[previewSlideIndex] || heroBanners[0];

  // Open Modal for New Hero Banner
  const handleOpenAddHeroModal = () => {
    setEditingHeroBannerId(null);
    setHeroFormData({
      title: 'Nueva Gran Promoción de Temporada',
      subtitle: 'Descubre los mejores descuentos en productos seleccionados con entrega rápida.',
      badge: 'NUEVA CAMPAÑA',
      ctaText: 'Comprar Ahora',
      categorySlug: 'todos',
      targetTab: 'catalog',
      bgGradient: BANNER_GRADIENT_PRESETS[0].value,
      imageUrl: PRESET_IMAGE_SUGGESTIONS[0].url,
      active: true,
      discountBadge: 'Hasta 50% OFF',
    });
    setIsHeroModalOpen(true);
  };

  // Open Modal to Edit Hero Banner
  const handleOpenEditHeroModal = (banner: HeroBannerItem) => {
    setEditingHeroBannerId(banner.id);
    setHeroFormData({
      title: banner.title,
      subtitle: banner.subtitle,
      badge: banner.badge,
      ctaText: banner.ctaText,
      categorySlug: banner.categorySlug,
      targetTab: banner.targetTab || 'catalog',
      bgGradient: banner.bgGradient,
      imageUrl: banner.imageUrl,
      active: banner.active,
      discountBadge: banner.discountBadge || '',
    });
    setIsHeroModalOpen(true);
  };

  // Duplicate Banner
  const handleDuplicateHeroBanner = (banner: HeroBannerItem) => {
    addHeroBanner({
      title: `${banner.title} (Copia)`,
      subtitle: banner.subtitle,
      badge: banner.badge,
      ctaText: banner.ctaText,
      categorySlug: banner.categorySlug,
      targetTab: banner.targetTab,
      bgGradient: banner.bgGradient,
      imageUrl: banner.imageUrl,
      active: false,
      discountBadge: banner.discountBadge,
    });
  };

  // Save Hero Banner Form
  const handleSaveHeroBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroFormData.title.trim()) return;

    if (editingHeroBannerId) {
      updateHeroBanner(editingHeroBannerId, heroFormData);
    } else {
      addHeroBanner(heroFormData);
    }
    setIsHeroModalOpen(false);
  };

  // Open Modal for Promo Banner
  const handleOpenAddPromoModal = () => {
    setEditingPromoId(null);
    setPromoFormData({
      title: 'Oferta Especial del Día',
      subtitle: 'Descuentos exclusivos por tiempo limitado',
      badge: 'HOT DEAL',
      buttonText: 'Ver Ofertas',
      imageUrl: PRESET_IMAGE_SUGGESTIONS[5].url,
      categorySlug: 'todos',
      targetTab: 'deals',
      bgAccentColor: 'bg-red-600',
      active: true,
    });
    setIsPromoModalOpen(true);
  };

  const handleOpenEditPromoModal = (promo: PromoCardBannerItem) => {
    setEditingPromoId(promo.id);
    setPromoFormData({
      title: promo.title,
      subtitle: promo.subtitle || '',
      badge: promo.badge,
      buttonText: promo.buttonText,
      imageUrl: promo.imageUrl,
      categorySlug: promo.categorySlug,
      targetTab: promo.targetTab || 'catalog',
      bgAccentColor: promo.bgAccentColor || 'bg-blue-600',
      active: promo.active,
    });
    setIsPromoModalOpen(true);
  };

  const handleSavePromoBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoFormData.title.trim()) return;

    if (editingPromoId) {
      updatePromoBanner(editingPromoId, promoFormData);
    } else {
      addPromoBanner(promoFormData);
    }
    setIsPromoModalOpen(false);
  };

  // Confirm and Execute Hero Banner Delete
  const handleConfirmDeleteHeroBanner = () => {
    if (bannerToDelete) {
      deleteHeroBanner(bannerToDelete.id);
      setBannerToDelete(null);
      // Adjust preview index if needed
      setPreviewSlideIndex(0);
    }
  };

  // Confirm and Execute Promo Banner Delete
  const handleConfirmDeletePromo = () => {
    if (promoToDelete) {
      deletePromoBanner(promoToDelete.id);
      setPromoToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Sliders className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
                Gestión de Carretes y Promociones
              </h2>
              <p className="text-xs text-gray-500">
                Personaliza los banners principales del carrusel, textos publicitarios, imágenes y elimina los que ya no utilices.
              </p>
            </div>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            id="admin-btn-new-hero-banner"
            onClick={handleOpenAddHeroModal}
            className="flex items-center gap-1.5 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nuevo Banner Principal</span>
          </button>

          <button
            id="admin-btn-preview-in-home"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer"
            title="Ir al inicio para ver cómo luce en vivo"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ver en Inicio</span>
          </button>

          {heroBanners.length > 0 && (
            <button
              id="admin-btn-clear-all-banners"
              onClick={() => setIsClearAllConfirmOpen(true)}
              className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              title="Eliminar todos los banners del carrete"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Vaciar Carretes</span>
            </button>
          )}

          <button
            id="admin-btn-reset-banners"
            onClick={() => setIsResetConfirmOpen(true)}
            className="flex items-center gap-1.5 bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 border border-gray-200 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer"
            title="Restablecer banners de demostración"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restaurar Originales</span>
          </button>
        </div>
      </div>

      {/* Subtabs for Hero Carousels vs Promo Cards */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveTabMode('hero')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTabMode === 'hero'
              ? 'bg-[#232f3e] text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Layers className="w-4 h-4 text-[#f3a847]" />
          <span>Carrete Principal / Hero Carousel ({heroBanners.length})</span>
          <span className="bg-emerald-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
            {activeHeroBanners.length} activos
          </span>
        </button>

        <button
          onClick={() => setActiveTabMode('promos')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
            activeTabMode === 'promos'
              ? 'bg-[#232f3e] text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200'
          }`}
        >
          <Tag className="w-4 h-4 text-pink-500" />
          <span>Tarjetas de Promoción Secundaria ({promoBanners.length})</span>
        </button>
      </div>

      {/* SECTION 1: HERO CAROUSEL MANAGER */}
      {activeTabMode === 'hero' && (
        <div className="space-y-6">
          {/* Live Simulator Preview Frame */}
          {currentPreviewBanner ? (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
              <div className="bg-gray-900 px-4 py-2.5 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <span className="font-mono text-[11px] text-gray-400 ml-2">
                    Previsualización en Vivo del Carrete {activeHeroBanners.length > 0 ? `(Slide ${previewSlideIndex + 1} de ${activeHeroBanners.length})` : '(Vista Previa)'}
                  </span>
                </div>

                {activeHeroBanners.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewSlideIndex((p) => (p - 1 + activeHeroBanners.length) % activeHeroBanners.length)}
                      className="p-1 rounded bg-gray-800 hover:bg-gray-700 text-white cursor-pointer"
                      title="Slide anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewSlideIndex((p) => (p + 1) % activeHeroBanners.length)}
                      className="p-1 rounded bg-gray-800 hover:bg-gray-700 text-white cursor-pointer"
                      title="Slide siguiente"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Banner Rendering */}
              <div className={`relative min-h-[220px] sm:min-h-[260px] bg-gradient-to-r ${currentPreviewBanner.bgGradient} p-6 flex items-center justify-between overflow-hidden`}>
                <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
                  <img
                    src={currentPreviewBanner.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="relative z-10 max-w-xl text-white space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    {currentPreviewBanner.badge && (
                      <span className="bg-[#f3a847] text-gray-950 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                        {currentPreviewBanner.badge}
                      </span>
                    )}
                    {currentPreviewBanner.discountBadge && (
                      <span className="bg-red-600 text-white px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                        {currentPreviewBanner.discountBadge}
                      </span>
                    )}
                    <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-xs">
                      Categoría: {categories.find((c) => c.slug === currentPreviewBanner.categorySlug)?.name || currentPreviewBanner.categorySlug}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black leading-tight drop-shadow-md">
                    {currentPreviewBanner.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-200 line-clamp-2">
                    {currentPreviewBanner.subtitle}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 bg-[#ffd814] text-gray-950 font-bold px-4 py-2 rounded-xl text-xs shadow-md">
                      <span>{currentPreviewBanner.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="hidden sm:block shrink-0 w-48 h-32 rounded-xl overflow-hidden shadow-xl border-2 border-white/20 relative z-10 bg-gray-900">
                  <img
                    src={currentPreviewBanner.imageUrl}
                    alt={currentPreviewBanner.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">No hay banners en el carrete principal</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Has eliminado todos los banners del carrete. Puedes crear uno nuevo a tu gusto o restaurar los banners de muestra.
              </p>
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={handleOpenAddHeroModal}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Crear Nuevo Banner</span>
                </button>
                <button
                  onClick={resetHeroBannersToDefault}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Cargar Banners de Muestra</span>
                </button>
              </div>
            </div>
          )}

          {/* List of Hero Banners */}
          {heroBanners.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
                  <span>Lista de Diapositivas en el Carrete ({heroBanners.length})</span>
                  <span className="text-xs text-gray-500 font-normal">
                    (Puedes editar, ordenar o eliminar cualquier banner)
                  </span>
                </h3>

                <button
                  onClick={handleOpenAddHeroModal}
                  className="text-xs font-bold text-[#007185] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar otro banner</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {heroBanners.map((banner, index) => {
                  const categoryObj = categories.find((c) => c.slug === banner.categorySlug);

                  return (
                    <div
                      key={banner.id}
                      className={`bg-white rounded-2xl border transition-all p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs ${
                        banner.active ? 'border-gray-200' : 'border-gray-200 bg-gray-50/70 opacity-75'
                      }`}
                    >
                      {/* Left: Reorder & Number & Thumbnail */}
                      <div className="flex items-center gap-3.5 w-full md:w-auto">
                        {/* Order buttons */}
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <button
                            onClick={() => moveHeroBanner(banner.id, 'up')}
                            disabled={index === 0}
                            title="Mover arriba"
                            className="p-1 rounded-md text-gray-400 hover:text-gray-800 hover:bg-gray-100 disabled:opacity-20 cursor-pointer"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <span className="text-xs font-bold font-mono text-gray-500 bg-gray-100 w-6 h-6 rounded-full flex items-center justify-center">
                            {index + 1}
                          </span>
                          <button
                            onClick={() => moveHeroBanner(banner.id, 'down')}
                            disabled={index === heroBanners.length - 1}
                            title="Mover abajo"
                            className="p-1 rounded-md text-gray-400 hover:text-gray-800 hover:bg-gray-100 disabled:opacity-20 cursor-pointer"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Thumbnail & Gradient Card */}
                        <div className={`relative w-28 sm:w-36 h-20 rounded-xl overflow-hidden bg-gradient-to-r ${banner.bgGradient} shrink-0 border border-gray-200 shadow-xs flex items-center justify-center`}>
                          <img
                            src={banner.imageUrl}
                            alt={banner.title}
                            className="w-full h-full object-cover opacity-80"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/20" />
                          {banner.discountBadge && (
                            <span className="absolute top-1 right-1 bg-red-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded-sm shadow-xs">
                              {banner.discountBadge}
                            </span>
                          )}
                        </div>

                        {/* Info & Content */}
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="bg-[#ffd814] text-gray-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                              {banner.badge}
                            </span>

                            <span className="text-[11px] text-gray-500 font-medium">
                              Destino: <strong className="text-gray-800">{categoryObj?.name || banner.categorySlug}</strong>
                            </span>

                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                banner.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              {banner.active ? '● Activo en Tienda' : '○ Pausado / Inactivo'}
                            </span>
                          </div>

                          <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate">
                            {banner.title}
                          </h4>

                          <p className="text-xs text-gray-500 line-clamp-1">
                            {banner.subtitle}
                          </p>

                          <div className="text-[11px] text-gray-600 flex items-center gap-3 pt-0.5">
                            <span>Botón CTA: <strong className="text-[#007185]">"{banner.ctaText}"</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Right Action Controls */}
                      <div className="flex items-center gap-1.5 self-end md:self-center shrink-0">
                        {/* Active Toggle Switch */}
                        <button
                          onClick={() => toggleHeroBannerActive(banner.id)}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            banner.active
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                          }`}
                          title={banner.active ? 'Desactivar banner' : 'Activar banner'}
                        >
                          {banner.active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          <span>{banner.active ? 'Visible' : 'Oculto'}</span>
                        </button>

                        {/* Duplicate */}
                        <button
                          onClick={() => handleDuplicateHeroBanner(banner)}
                          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                          title="Duplicar como borrador"
                        >
                          <Copy className="w-4 h-4" />
                        </button>

                        {/* Edit Modal Button */}
                        <button
                          id={`btn-edit-hero-banner-${banner.id}`}
                          onClick={() => handleOpenEditHeroModal(banner)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-xl text-xs shadow-xs transition-all cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Editar</span>
                        </button>

                        {/* Delete Button (Opens In-App Confirmation Modal) */}
                        <button
                          id={`btn-delete-hero-banner-${banner.id}`}
                          onClick={() => setBannerToDelete(banner)}
                          className="flex items-center gap-1 p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                          title="Eliminar este banner"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span className="text-xs font-bold">Eliminar</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: PROMO CARDS MANAGER */}
      {activeTabMode === 'promos' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                Tarjetas y Tiras de Promoción Secundaria
              </h3>
              <p className="text-xs text-gray-500">
                Aparecen en la tienda destacando secciones clave como Ofertas Flash, Retiro en Tienda y Categorías recomendadas.
              </p>
            </div>

            <button
              onClick={handleOpenAddPromoModal}
              className="flex items-center gap-1.5 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-3.5 py-2 rounded-xl text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nueva Tarjeta de Promoción</span>
            </button>
          </div>

          {promoBanners.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center mx-auto">
                <Tag className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">No hay tarjetas de promoción secundaria</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Crea tarjetas de ofertas personalizadas o restaura las tarjetas promocionales de muestra.
              </p>
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={handleOpenAddPromoModal}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Crear Tarjeta</span>
                </button>
                <button
                  onClick={resetPromoBannersToDefault}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar Tarjetas Muestra</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {promoBanners.map((promo) => {
                const categoryObj = categories.find((c) => c.slug === promo.categorySlug);

                return (
                  <div
                    key={promo.id}
                    className={`bg-white rounded-2xl border transition-all overflow-hidden flex flex-col justify-between shadow-xs ${
                      promo.active ? 'border-gray-200' : 'border-gray-200 bg-gray-50/70 opacity-70'
                    }`}
                  >
                    <div className="relative h-36 bg-gray-900 overflow-hidden">
                      <img
                        src={promo.imageUrl}
                        alt={promo.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-between p-3">
                        <div className="flex items-center justify-between">
                          <span className={`${promo.bgAccentColor || 'bg-red-600'} text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase shadow-xs`}>
                            {promo.badge}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${promo.active ? 'bg-emerald-500 text-white' : 'bg-gray-600 text-gray-200'}`}>
                            {promo.active ? 'Activa' : 'Pausada'}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-white font-bold text-base leading-tight">
                            {promo.title}
                          </h4>
                          {promo.subtitle && (
                            <p className="text-xs text-gray-300 mt-0.5 line-clamp-1">
                              {promo.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="text-xs space-y-1">
                        <p className="text-gray-600">
                          Destino: <strong>{categoryObj?.name || promo.categorySlug}</strong>
                        </p>
                        <p className="text-gray-600">
                          Botón: <strong className="text-[#007185]">"{promo.buttonText}"</strong>
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                        <button
                          onClick={() => togglePromoBannerActive(promo.id)}
                          className="text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
                        >
                          {promo.active ? 'Pausar' : 'Activar'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenEditPromoModal(promo)}
                            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => setPromoToDelete(promo)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                            title="Eliminar tarjeta"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* MODAL 1: EDIT / CREATE HERO BANNER */}
      {isHeroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="bg-[#232f3e] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#ffd814] text-gray-950 flex items-center justify-center">
                  <Sliders className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">
                    {editingHeroBannerId ? 'Editar Banner del Carrete' : 'Crear Nuevo Banner para el Carrete'}
                  </h3>
                  <span className="text-[10px] text-gray-300">
                    Configura textos, llamada a la acción, gradiente de fondo e imagen
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsHeroModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form with Live Preview */}
            <form onSubmit={handleSaveHeroBanner} className="p-5 overflow-y-auto space-y-5 text-xs flex-1">
              
              {/* LIVE FORM PREVIEW ACCORDION */}
              <div className="space-y-1.5">
                <label className="block font-bold text-gray-700">Previsualización en Tiempo Real:</label>
                <div className={`relative min-h-[160px] rounded-xl bg-gradient-to-r ${heroFormData.bgGradient} p-4 sm:p-5 flex items-center justify-between overflow-hidden shadow-inner border border-gray-200`}>
                  <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
                    <img
                      src={heroFormData.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="relative z-10 max-w-md text-white space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {heroFormData.badge && (
                        <span className="bg-[#f3a847] text-gray-950 px-2 py-0.5 rounded-full text-[9px] font-black uppercase">
                          {heroFormData.badge}
                        </span>
                      )}
                      {heroFormData.discountBadge && (
                        <span className="bg-red-600 text-white px-2 py-0.5 rounded-full text-[9px] font-black uppercase">
                          {heroFormData.discountBadge}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base sm:text-lg font-black leading-tight">
                      {heroFormData.title || 'Título del banner de promoción'}
                    </h4>

                    <p className="text-[11px] text-gray-200 line-clamp-2">
                      {heroFormData.subtitle || 'Subtítulo descriptivo de las ofertas y beneficios.'}
                    </p>

                    <div className="pt-1">
                      <span className="inline-block bg-[#ffd814] text-gray-950 font-bold px-3 py-1.5 rounded-lg text-[11px]">
                        {heroFormData.ctaText || 'Comprar Ahora'}
                      </span>
                    </div>
                  </div>

                  <div className="hidden sm:block shrink-0 w-32 h-24 rounded-lg overflow-hidden border border-white/30 bg-gray-900 relative z-10">
                    <img
                      src={heroFormData.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-gray-700 mb-1">
                    Título Principal del Banner *
                  </label>
                  <input
                    type="text"
                    required
                    value={heroFormData.title}
                    onChange={(e) => setHeroFormData({ ...heroFormData, title: e.target.value })}
                    placeholder="Ej. Gran Venta de Tecnología y Hogar"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Badge / Distintivo Superior
                  </label>
                  <input
                    type="text"
                    value={heroFormData.badge}
                    onChange={(e) => setHeroFormData({ ...heroFormData, badge: e.target.value })}
                    placeholder="Ej. OFERTAS LIMITADAS, CYBER WEEK"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs uppercase"
                  />
                </div>
              </div>

              {/* Subtitle & Discount Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-gray-700 mb-1">
                    Subtítulo / Bajada Publicitaria
                  </label>
                  <input
                    type="text"
                    value={heroFormData.subtitle}
                    onChange={(e) => setHeroFormData({ ...heroFormData, subtitle: e.target.value })}
                    placeholder="Ej. Ahorra hasta un 40% en miles de productos con envío garantizado"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Etiqueta de Descuento (opcional)
                  </label>
                  <input
                    type="text"
                    value={heroFormData.discountBadge || ''}
                    onChange={(e) => setHeroFormData({ ...heroFormData, discountBadge: e.target.value })}
                    placeholder="Ej. Hasta 40% OFF, Retiro Gratis"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  />
                </div>
              </div>

              {/* CTA Button Text & Target Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-gray-50 p-3.5 rounded-xl border border-gray-200">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Texto del Botón (CTA) *
                  </label>
                  <input
                    type="text"
                    required
                    value={heroFormData.ctaText}
                    onChange={(e) => setHeroFormData({ ...heroFormData, ctaText: e.target.value })}
                    placeholder="Ej. Ver Ofertas Exclusivas"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Categoría Destino
                  </label>
                  <select
                    value={heroFormData.categorySlug}
                    onChange={(e) => setHeroFormData({ ...heroFormData, categorySlug: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  >
                    <option value="todos">Todas las categorías</option>
                    {categories.filter((c) => c.slug !== 'todos').map((cat) => (
                      <option key={cat.id} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Sección a Abrir
                  </label>
                  <select
                    value={heroFormData.targetTab || 'catalog'}
                    onChange={(e) => setHeroFormData({ ...heroFormData, targetTab: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs"
                  >
                    <option value="catalog">Catálogo de Productos</option>
                    <option value="deals">Ofertas del Día</option>
                    <option value="stores">Sucursales & Retiro</option>
                    <option value="tracking">Rastreo de Paquetes</option>
                  </select>
                </div>
              </div>

              {/* Background Gradient Palette Picker */}
              <div>
                <label className="block font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-purple-600" />
                  <span>Estilo & Gradiente de Fondo:</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {BANNER_GRADIENT_PRESETS.map((preset) => {
                    const isSelected = heroFormData.bgGradient === preset.value;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setHeroFormData({ ...heroFormData, bgGradient: preset.value })}
                        className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-gray-900 ring-2 ring-gray-900 bg-gray-50 font-bold'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-lg shrink-0 border border-black/20"
                          style={{ backgroundColor: preset.previewColor }}
                        />
                        <span className="text-[11px] text-gray-800 truncate">{preset.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 ml-auto text-emerald-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Image URL & Preset Suggestions */}
              <div className="space-y-2">
                <label className="block font-bold text-gray-700 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-blue-600" />
                  <span>URL de la Imagen de Promoción *</span>
                </label>
                <input
                  type="url"
                  required
                  value={heroFormData.imageUrl}
                  onChange={(e) => setHeroFormData({ ...heroFormData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden text-xs font-mono"
                />

                {/* Preset Suggestions Quick Clicks */}
                <div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1.5">
                    O selecciona una imagen de muestra en alta resolución:
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {PRESET_IMAGE_SUGGESTIONS.map((sug, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setHeroFormData({ ...heroFormData, imageUrl: sug.url })}
                        className={`p-1 rounded-lg border text-left text-[10px] truncate transition-colors cursor-pointer flex items-center gap-1.5 ${
                          heroFormData.imageUrl === sug.url
                            ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <img src={sug.url} alt={sug.label} className="w-5 h-5 rounded object-cover" referrerPolicy="no-referrer" />
                        <span className="truncate">{sug.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Toggle Checkbox */}
              <div className="pt-2">
                <label className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={heroFormData.active}
                    onChange={(e) => setHeroFormData({ ...heroFormData, active: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847] w-4 h-4"
                  />
                  <span className="font-semibold text-gray-800 text-xs">
                    Activar y mostrar este banner en el carrusel de la tienda
                  </span>
                </label>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-gray-200 flex items-center justify-between gap-2">
                {editingHeroBannerId ? (
                  <button
                    type="button"
                    onClick={() => {
                      const banner = heroBanners.find((b) => b.id === editingHeroBannerId);
                      if (banner) {
                        setIsHeroModalOpen(false);
                        setBannerToDelete(banner);
                      }
                    }}
                    className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Eliminar este banner</span>
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsHeroModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    id="btn-save-hero-banner"
                    className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingHeroBannerId ? 'Guardar Cambios de Banner' : 'Publicar Banner en Carrete'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT / CREATE PROMO BANNER */}
      {isPromoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95">
            <div className="bg-[#232f3e] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-pink-400" />
                <h3 className="font-bold text-base">
                  {editingPromoId ? 'Editar Tarjeta Promocional' : 'Nueva Tarjeta Promocional'}
                </h3>
              </div>
              <button
                onClick={() => setIsPromoModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePromoBanner} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Título de la Promoción *</label>
                <input
                  type="text"
                  required
                  value={promoFormData.title}
                  onChange={(e) => setPromoFormData({ ...promoFormData, title: e.target.value })}
                  placeholder="Ej. Ofertas Flash del Día"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Subtítulo / Descripción</label>
                <input
                  type="text"
                  value={promoFormData.subtitle}
                  onChange={(e) => setPromoFormData({ ...promoFormData, subtitle: e.target.value })}
                  placeholder="Ej. Precios especiales que terminan en 24 horas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge / Tag</label>
                  <input
                    type="text"
                    value={promoFormData.badge}
                    onChange={(e) => setPromoFormData({ ...promoFormData, badge: e.target.value })}
                    placeholder="Ej. HOT DEAL, 40% OFF"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden uppercase font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Texto del Botón</label>
                  <input
                    type="text"
                    value={promoFormData.buttonText}
                    onChange={(e) => setPromoFormData({ ...promoFormData, buttonText: e.target.value })}
                    placeholder="Ej. Aprovechar Oferta"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Categoría</label>
                  <select
                    value={promoFormData.categorySlug}
                    onChange={(e) => setPromoFormData({ ...promoFormData, categorySlug: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  >
                    <option value="todos">Todas las categorías</option>
                    {categories.filter((c) => c.slug !== 'todos').map((cat) => (
                      <option key={cat.id} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Color del Distintivo</label>
                  <select
                    value={promoFormData.bgAccentColor}
                    onChange={(e) => setPromoFormData({ ...promoFormData, bgAccentColor: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden"
                  >
                    <option value="bg-red-600">Rojo Intenso (Flash)</option>
                    <option value="bg-blue-600">Azul shopsespress</option>
                    <option value="bg-emerald-600">Verde Esmeralda</option>
                    <option value="bg-purple-600">Púrpura Tech</option>
                    <option value="bg-amber-500">Ámbar Dorado</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">URL de Imagen</label>
                <input
                  type="url"
                  required
                  value={promoFormData.imageUrl}
                  onChange={(e) => setPromoFormData({ ...promoFormData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#f3a847] focus:outline-hidden font-mono text-[11px]"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={promoFormData.active}
                    onChange={(e) => setPromoFormData({ ...promoFormData, active: e.target.checked })}
                    className="rounded text-amber-500 focus:ring-[#f3a847]"
                  />
                  <span className="font-semibold text-gray-800">Activa en tienda</span>
                </label>
              </div>

              <div className="pt-3 border-t border-gray-200 flex items-center justify-between gap-2">
                {editingPromoId ? (
                  <button
                    type="button"
                    onClick={() => {
                      const promo = promoBanners.find((p) => p.id === editingPromoId);
                      if (promo) {
                        setIsPromoModalOpen(false);
                        setPromoToDelete(promo);
                      }
                    }}
                    className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Eliminar Tarjeta</span>
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPromoModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    Guardar Tarjeta
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL 1: DELETE HERO BANNER */}
      {bannerToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden animate-in zoom-in-95">
            <div className="bg-red-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-white/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-base text-white">¿Eliminar Banner del Carrete?</h3>
              </div>
              <button
                onClick={() => setBannerToDelete(null)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <p className="text-gray-700">
                ¿Estás seguro de que deseas eliminar permanentemente este banner del carrete de la tienda?
              </p>

              {/* Banner Details Preview Card */}
              <div className={`rounded-xl p-3.5 bg-gradient-to-r ${bannerToDelete.bgGradient} text-white flex items-center gap-3 overflow-hidden shadow-inner border border-gray-300`}>
                <img
                  src={bannerToDelete.imageUrl}
                  alt={bannerToDelete.title}
                  className="w-16 h-12 rounded-lg object-cover border border-white/30 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <span className="bg-[#ffd814] text-gray-950 text-[9px] font-black px-1.5 py-0.2 rounded-xs uppercase">
                    {bannerToDelete.badge}
                  </span>
                  <h4 className="font-black text-sm truncate mt-0.5">{bannerToDelete.title}</h4>
                  <p className="text-[10px] text-gray-200 truncate">{bannerToDelete.subtitle}</p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setBannerToDelete(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  id="btn-confirm-delete-banner"
                  onClick={handleConfirmDeleteHeroBanner}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Sí, Eliminar Definitivamente</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL 2: DELETE PROMO CARD */}
      {promoToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden animate-in zoom-in-95">
            <div className="bg-red-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-white/20 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-base text-white">¿Eliminar Tarjeta Promocional?</h3>
              </div>
              <button
                onClick={() => setPromoToDelete(null)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <p className="text-gray-700">
                Se removerá la tarjeta publicitaria <strong>"{promoToDelete.title}"</strong> de la tienda.
              </p>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPromoToDelete(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDeletePromo}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Eliminar Tarjeta</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL 3: CLEAR ALL BANNERS */}
      {isClearAllConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden animate-in zoom-in-95">
            <div className="bg-red-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-white" />
                <h3 className="font-bold text-base text-white">¿Vaciar y Eliminar Todos los Carretes?</h3>
              </div>
              <button
                onClick={() => setIsClearAllConfirmOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <p className="text-gray-700">
                Esta acción eliminará todos los {heroBanners.length} banners del carrusel principal actual. Podrás crear nuevos banners limpios desde cero cuando desees.
              </p>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsClearAllConfirmOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  id="btn-confirm-clear-all"
                  onClick={() => {
                    clearAllHeroBanners();
                    setIsClearAllConfirmOpen(false);
                  }}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Sí, Eliminar Todos</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL 4: RESET TO DEMO DEFAULTS */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden animate-in zoom-in-95">
            <div className="bg-[#232f3e] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-[#ffd814]" />
                <h3 className="font-bold text-base text-white">¿Restablecer Banners Predeterminados?</h3>
              </div>
              <button
                onClick={() => setIsResetConfirmOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <p className="text-gray-700">
                Se restaurarán las diapositivas y tarjetas promocionales originales de fábrica.
              </p>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  id="btn-confirm-reset-banners"
                  onClick={() => {
                    resetHeroBannersToDefault();
                    resetPromoBannersToDefault();
                    setIsResetConfirmOpen(false);
                  }}
                  className="px-5 py-2 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restablecer Ahora</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
