import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { 
  Package, 
  Truck, 
  Store, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  RotateCcw, 
  Receipt,
  Eye,
  ShoppingBag,
  ShieldCheck,
  HelpCircle,
  QrCode,
  X,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const OrdersListView: React.FC = () => {
  const { orders, setActiveTrackingOrder, setActiveTab, setSelectedProduct, products, showToast } = useStore();
  const [filter, setFilter] = useState<'all' | 'in_progress' | 'delivered' | 'returns'>('all');

  // Return Modal State
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<Order | null>(null);
  const [returnReason, setReturnReason] = useState('wrong_size');
  const [returnComments, setReturnComments] = useState('');
  const [returnMethod, setReturnMethod] = useState<'store_dropoff' | 'home_pickup'>('store_dropoff');
  const [refundTarget, setRefundTarget] = useState<'store_credit' | 'original_payment'>('store_credit');
  const [returnSuccessData, setReturnSuccessData] = useState<{ rma: string; orderId: string } | null>(null);

  const filteredOrders = orders.filter((ord) => {
    if (filter === 'in_progress') return ord.currentStatus !== 'delivered';
    if (filter === 'delivered') return ord.currentStatus === 'delivered';
    return true;
  });

  const handleStartReturn = (ord: Order) => {
    setSelectedOrderForReturn(ord);
    setReturnSuccessData(null);
    setReturnReason('wrong_size');
    setReturnComments('');
  };

  const handleSubmitReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForReturn) return;
    const rma = `RMA-${Math.floor(100000 + Math.random() * 900000)}`;
    setReturnSuccessData({
      rma,
      orderId: selectedOrderForReturn.id
    });
    showToast(`✓ Solicitud de devolución autorizada: ${rma}`, 'success');
  };

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#131921] via-[#232f3e] to-[#1c2430] rounded-2xl p-5 sm:p-6 text-white shadow-md border border-amber-400/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#ffd814] text-gray-950 flex items-center justify-center font-black shadow-md shrink-0">
            <Package className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-[#ffd814] text-gray-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Devoluciones y Pedidos
              </span>
              <span className="bg-emerald-800/80 text-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-600/40 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-300" />
                Garantía Total 30 Días
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
              Devoluciones, Pedidos y Seguimiento
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
              Revisa el estado de todas tus compras, códigos de entrega en sucursal o tramita una devolución fácil sin costo.
            </p>
          </div>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center gap-1 bg-black/40 p-1.5 rounded-xl border border-white/10 text-xs font-bold shrink-0 flex-wrap">
          <button
            id="orders-filter-all-btn"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filter === 'all' ? 'bg-[#ffd814] text-gray-950 shadow-sm' : 'text-gray-300 hover:text-white'
            }`}
          >
            Todos ({orders.length})
          </button>
          <button
            id="orders-filter-in-progress-btn"
            onClick={() => setFilter('in_progress')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filter === 'in_progress' ? 'bg-[#ffd814] text-gray-950 shadow-sm' : 'text-gray-300 hover:text-white'
            }`}
          >
            En Camino ({orders.filter((o) => o.currentStatus !== 'delivered').length})
          </button>
          <button
            id="orders-filter-delivered-btn"
            onClick={() => setFilter('delivered')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filter === 'delivered' ? 'bg-[#ffd814] text-gray-950 shadow-sm' : 'text-gray-300 hover:text-white'
            }`}
          >
            Entregados ({orders.filter((o) => o.currentStatus === 'delivered').length})
          </button>
          <button
            id="orders-filter-returns-btn"
            onClick={() => setFilter('returns')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              filter === 'returns' ? 'bg-[#ffd814] text-gray-950 shadow-sm' : 'text-amber-300 hover:text-white'
            }`}
          >
            ↺ Devoluciones
          </button>
        </div>
      </div>

      {/* When Returns tab is chosen */}
      {filter === 'returns' ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900">Política de Devoluciones shopsespress</h2>
              <p className="text-xs text-gray-600">Tienes hasta 30 días naturales desde la entrega para devolver cualquier producto sin costo.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <span className="w-7 h-7 rounded-full bg-[#131921] text-white flex items-center justify-center text-xs font-bold">1</span>
              <p className="text-xs font-bold text-gray-900">Selecciona el Pedido</p>
              <p className="text-[11px] text-gray-500">Elige el artículo que deseas regresar y selecciona el motivo de tu devolución.</p>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <span className="w-7 h-7 rounded-full bg-[#131921] text-white flex items-center justify-center text-xs font-bold">2</span>
              <p className="text-xs font-bold text-gray-900">Entrega en Sucursal o Casillero</p>
              <p className="text-[11px] text-gray-500">Presenta el código QR generado en cualquier tienda o casillero shopsespress.</p>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <span className="w-7 h-7 rounded-full bg-[#131921] text-white flex items-center justify-center text-xs font-bold">3</span>
              <p className="text-xs font-bold text-gray-900">Reembolso Inmediato</p>
              <p className="text-[11px] text-gray-500">Recibe tu saldo al instante en tu cuenta o reembolso directo a tu tarjeta.</p>
            </div>
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Tus pedidos elegibles para devolución:</h3>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-mono font-bold text-xs text-gray-900">Guía #{ord.trackingNumber}</span>
                    <p className="text-xs text-gray-600">Fecha: {ord.date} • Total: <strong>${ord.total.toFixed(2)}</strong> ({ord.items.length} artículos)</p>
                  </div>
                  <button
                    onClick={() => handleStartReturn(ord)}
                    className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-black px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-xs cursor-pointer self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Iniciar Devolución</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center max-w-lg mx-auto space-y-3">
          <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto" />
          <h3 className="text-lg font-bold text-gray-900">No hay pedidos en esta categoría</h3>
          <p className="text-xs text-gray-500">Explora nuestro catálogo para encontrar productos con entrega rápida.</p>
          <button
            onClick={() => setActiveTab('catalog')}
            className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-4 py-2 rounded-xl text-xs shadow-xs"
          >
            Ir al Catálogo
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map((ord) => {
            const isStore = ord.deliveryType === 'store_pickup';
            const isReady = ord.currentStatus === 'ready_for_store_pickup';

            return (
              <div 
                key={ord.id}
                id={`order-card-${ord.id}`}
                className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden hover:border-gray-300 transition-all"
              >
                {/* Order Top Bar */}
                <div className="bg-gray-50 p-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    <div>
                      <span className="text-gray-500 uppercase text-[10px] font-bold block">Pedido realizado</span>
                      <span className="font-bold text-gray-900">{ord.date}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 uppercase text-[10px] font-bold block">Total</span>
                      <span className="font-black text-gray-900">${ord.total.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 uppercase text-[10px] font-bold block">Enviar / Retirar en</span>
                      <span className="font-bold text-gray-900">
                        {isStore ? ord.pickupStore?.name : ord.shippingAddress?.fullName}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-gray-500 uppercase text-[10px] font-bold block">Número de Guía</span>
                    <span className="font-mono font-bold text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-200">
                      {ord.trackingNumber}
                    </span>
                  </div>
                </div>

                {/* Order Body */}
                <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  
                  {/* Status & Items */}
                  <div className="space-y-4 flex-1">
                    {/* Status Badge */}
                    <div className="flex items-center gap-2">
                      {isReady ? (
                        <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold border border-emerald-300 animate-pulse">
                          <Store className="w-4 h-4 text-emerald-700" />
                          <span>¡Listo para Retirar en Tienda! (Código: {ord.pickupCode})</span>
                        </div>
                      ) : ord.currentStatus === 'delivered' ? (
                        <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-900 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          <span>Entregado / Retirado con éxito</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
                          <Truck className="w-4 h-4 text-[#c7511f]" />
                          <span>En camino hacia la sucursal de destino</span>
                        </div>
                      )}

                      <span className="text-xs text-gray-500">
                        • {ord.estimatedDeliveryDate}
                      </span>
                    </div>

                    {/* Item Thumbnails */}
                    <div className="flex flex-wrap items-center gap-4">
                      {ord.items.map((it) => (
                        <div key={it.productId} className="flex items-center gap-3">
                          <img
                            src={it.image}
                            alt={it.title}
                            className="w-16 h-16 object-contain bg-gray-50 rounded-lg p-1.5 border border-gray-200"
                          />
                          <div>
                            <p className="text-xs font-bold text-gray-900 line-clamp-1 max-w-xs">{it.title}</p>
                            <p className="text-[11px] text-gray-500">Cant: {it.quantity} • ${it.price.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 lg:w-56">
                    <button
                      id={`track-order-btn-${ord.id}`}
                      onClick={() => {
                        setActiveTrackingOrder(ord);
                        setActiveTab('tracking');
                      }}
                      className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-2.5 px-4 rounded-xl text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Rastrear este Paquete</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        setActiveTrackingOrder(ord);
                        setActiveTab('tracking');
                      }}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>Ver Pase Digital y Recibo</span>
                    </button>

                    <button
                      id={`return-order-btn-${ord.id}`}
                      onClick={() => handleStartReturn(ord)}
                      className="w-full bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 font-bold py-1.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
                      <span>Devolver o Reemplazar</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* RETURN MODAL */}
      {selectedOrderForReturn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-gray-200 space-y-4 relative">
            <button
              onClick={() => setSelectedOrderForReturn(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {!returnSuccessData ? (
              <form onSubmit={handleSubmitReturn} className="space-y-4">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-gray-900">
                      Solicitud de Devolución
                    </h3>
                    <p className="text-xs text-gray-500">
                      Pedido #{selectedOrderForReturn.trackingNumber} • Total: ${selectedOrderForReturn.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Motivo de la devolución:</label>
                  <select
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-[#f3a847]"
                  >
                    <option value="wrong_size">Talla, tamaño o modelo incorrecto</option>
                    <option value="defective">Producto defectuoso o dañado</option>
                    <option value="not_as_described">No coincide con la descripción</option>
                    <option value="changed_mind">Ya no lo necesito</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Método de Reembolso:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRefundTarget('store_credit')}
                      className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                        refundTarget === 'store_credit' ? 'border-[#f3a847] bg-amber-50 text-amber-950 ring-1 ring-[#f3a847]' : 'border-gray-200 bg-gray-50 text-gray-700'
                      }`}
                    >
                      <span className="block font-black">Saldo shopsespress</span>
                      <span className="text-[10px] text-gray-500 font-normal">Reembolso inmediato al escanear</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRefundTarget('original_payment')}
                      className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                        refundTarget === 'original_payment' ? 'border-[#f3a847] bg-amber-50 text-amber-950 ring-1 ring-[#f3a847]' : 'border-gray-200 bg-gray-50 text-gray-700'
                      }`}
                    >
                      <span className="block font-black">Tarjeta Original</span>
                      <span className="text-[10px] text-gray-500 font-normal">3 a 5 días hábiles bancarios</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Comentarios adicionales (opcional):</label>
                  <textarea
                    rows={2}
                    placeholder="Describe brevemente el detalle..."
                    value={returnComments}
                    onChange={(e) => setReturnComments(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-[#f3a847]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderForReturn(null)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-black rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirmar Solicitud</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-black text-lg text-gray-900">
                    ¡Devolución Autorizada con Éxito!
                  </h3>
                  <p className="text-xs text-gray-600">
                    Código de Autorización RMA: <strong className="font-mono text-purple-900">{returnSuccessData.rma}</strong>
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-2">
                  <QrCode className="w-12 h-12 mx-auto text-gray-800" />
                  <p className="font-bold text-gray-800">Presenta este código en cualquier sucursal o casillero</p>
                  <p className="text-[11px] text-gray-500">Un asesor recibirá el paquete y se acreditará tu reembolso automáticamente.</p>
                </div>

                <button
                  onClick={() => setSelectedOrderForReturn(null)}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-black py-2.5 rounded-xl text-xs shadow-sm"
                >
                  Entendido y Guardar Pase
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
