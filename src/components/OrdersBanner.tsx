import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Package, 
  Truck, 
  RotateCcw, 
  Store, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export const OrdersBanner: React.FC = () => {
  const { orders, setActiveTab, setActiveTrackingOrder } = useStore();

  const activeOrder = orders.find((o) => o.currentStatus !== 'delivered') || orders[0];

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-4 pt-3">
      <div className="bg-gradient-to-r from-[#1c2430] via-[#232f3e] to-[#131921] rounded-2xl p-4 sm:p-5 text-white shadow-md border border-amber-400/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left info */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-[#ffd814] shadow-sm shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-[#ffd814] text-gray-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                Centro de Compras & Devoluciones
              </span>
              {activeOrder && activeOrder.currentStatus === 'ready_for_store_pickup' && (
                <span className="bg-emerald-500/30 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/40 flex items-center gap-1">
                  <Store className="w-3 h-3" />
                  ¡Paquete listo para retirar!
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-black tracking-tight text-white mt-1">
              Devoluciones, Pedidos y Seguimiento en Tienda
            </h3>
            <p className="text-xs text-gray-300 mt-0.5">
              Consulta en tiempo real el estatus de tus compras, códigos de retiro en sucursal o gestiona devoluciones con garantía de 30 días.
            </p>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            id="orders-banner-view-all-btn"
            onClick={() => setActiveTab('orders')}
            className="bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Package className="w-4 h-4" />
            <span>Ver Mis Pedidos ({orders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            id="orders-banner-track-live-btn"
            onClick={() => {
              if (activeOrder) setActiveTrackingOrder(activeOrder);
              setActiveTab('tracking');
            }}
            className="bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold px-3.5 py-2 rounded-xl text-xs border border-white/20 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Truck className="w-4 h-4 text-emerald-400" />
            <span>Rastrear en Vivo</span>
          </button>
        </div>

      </div>
    </div>
  );
};
