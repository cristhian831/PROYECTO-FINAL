import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Store, MapPin, Clock, Phone, ShieldCheck, Check, Navigation, Sparkles } from 'lucide-react';

export const StoreLocatorModal: React.FC = () => {
  const {
    isStoreModalOpen,
    setIsStoreModalOpen,
    stores,
    selectedStore,
    setSelectedStore,
    showToast,
  } = useStore();

  const [searchCity, setSearchCity] = useState('');

  if (!isStoreModalOpen) return null;

  const filteredStores = stores.filter((st) =>
    st.name.toLowerCase().includes(searchCity.toLowerCase()) ||
    st.city.toLowerCase().includes(searchCity.toLowerCase()) ||
    st.zone.toLowerCase().includes(searchCity.toLowerCase())
  );

  const handleSelect = (store: typeof stores[0]) => {
    setSelectedStore(store);
    setIsStoreModalOpen(false);
    showToast(`Sucursal seleccionada: ${store.name}`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white text-gray-900 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-[#131921] text-white p-4 sm:p-5 flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <Store className="w-6 h-6 text-[#f3a847]" />
            <div>
              <h2 className="font-bold text-base sm:text-lg">Directorio de Sucursales y Casilleros</h2>
              <p className="text-xs text-gray-400">Selecciona tu tienda para compras con retiro gratis en 2 horas</p>
            </div>
          </div>

          <button
            onClick={() => setIsStoreModalOpen(false)}
            className="text-gray-400 hover:text-white p-1 rounded-lg"
            aria-label="Cerrar modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="relative max-w-md">
            <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por zona, ciudad o plaza (ej. Reforma, Polanco, Satélite...)"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
            />
          </div>
        </div>

        {/* Store List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
          {filteredStores.map((st) => {
            const isSelected = selectedStore.id === st.id;

            return (
              <div
                key={st.id}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isSelected
                    ? 'border-[#e77600] bg-amber-50/60 shadow-md ring-1 ring-amber-300'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-gray-900">{st.name}</h3>
                    {isSelected && (
                      <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                        Tu Tienda Actual
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-700 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                    <span>{st.address} ({st.zone}, {st.city})</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#f3a847]" />
                      {st.hours}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-blue-500" />
                      {st.phone}
                    </span>
                  </div>

                  {st.hasLockers && (
                    <div className="pt-1 flex items-center gap-1.5 text-emerald-700 font-semibold text-[11px]">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      <span>{st.lockerName} activo para retiro 24/7 con código QR</span>
                    </div>
                  )}
                </div>

                <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0">
                  <button
                    onClick={() => handleSelect(st)}
                    className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1 ${
                      isSelected
                        ? 'bg-emerald-700 text-white cursor-default'
                        : 'bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Seleccionada</span>
                      </>
                    ) : (
                      <span>Elegir esta Tienda</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 text-center text-xs text-gray-500">
          Todas las sucursales shopsespress cuentan con estacionamiento y seguridad para retiro rápido.
        </div>

      </div>
    </div>
  );
};
