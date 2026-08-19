import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order, TrackingStatus } from '../types';
import { 
  Package, 
  Truck, 
  Store, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  QrCode, 
  Barcode, 
  ShieldCheck, 
  ExternalLink, 
  Printer, 
  Phone, 
  Navigation,
  ArrowRight,
  Info,
  Lock
} from 'lucide-react';

export const OrderTrackingView: React.FC = () => {
  const { 
    orders, 
    activeTrackingOrder, 
    setActiveTrackingOrder, 
    setSelectedProduct, 
    products, 
    showToast 
  } = useStore();

  const [activeTab, setActiveTabFilter] = useState<'all' | 'in_progress' | 'completed'>('all');

  const order = activeTrackingOrder || orders[0];

  if (!order) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm max-w-md mx-auto space-y-4">
          <Package className="w-16 h-16 text-gray-400 mx-auto" />
          <h2 className="text-xl font-bold text-gray-900">No hay pedidos registrados</h2>
          <p className="text-xs text-gray-600">
            Realiza una compra en nuestro catálogo para comenzar el seguimiento en tiempo real.
          </p>
        </div>
      </div>
    );
  }

  const isStorePickup = order.deliveryType === 'store_pickup';
  const isReadyAtStore = order.currentStatus === 'ready_for_store_pickup';
  const isDelivered = order.currentStatus === 'delivered';

  // Calculate overall progress percentage
  const statusWeights: Record<TrackingStatus, number> = {
    confirmed: 15,
    preparing: 35,
    in_transit: 55,
    out_for_delivery: 75,
    ready_for_store_pickup: isStorePickup ? 100 : 90,
    delivered: 100,
  };

  const progressPct = statusWeights[order.currentStatus] || 20;

  const handlePrintPass = () => {
    window.print();
    showToast('Generando pase de retiro para impresión...', 'info');
  };

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
            <span>Tu Cuenta</span>
            <span>&gt;</span>
            <span>Tus Pedidos</span>
            <span>&gt;</span>
            <span className="text-gray-900 font-bold">Rastreo de Envíos</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 flex items-center gap-2.5">
            <Truck className="w-7 h-7 text-[#c7511f]" />
            <span>Seguimiento de Paquete en Tiempo Real</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
            Rastrea el recorrido de tus productos desde el centro de distribución hasta la tienda de destino o tu puerta.
          </p>
        </div>

        {/* Order Selector Pill Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <label className="text-xs font-bold text-gray-700">Ver pedido:</label>
          <select
            value={order.id}
            onChange={(e) => {
              const selected = orders.find((o) => o.id === e.target.value);
              if (selected) setActiveTrackingOrder(selected);
            }}
            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs font-bold text-gray-900 shadow-sm focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
          >
            {orders.map((ord) => (
              <option key={ord.id} value={ord.id}>
                #{ord.trackingNumber} — {ord.items[0]?.title.slice(0, 22)}... (
                {ord.currentStatus === 'ready_for_store_pickup' ? '¡En Tienda!' : ord.currentStatus === 'delivered' ? 'Entregado' : 'En camino'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Tracking Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Main Tracking Card, Map Visualization & Timeline (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Status Hero Card */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-6">
            
            {/* Top Status Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    Guía: {order.trackingNumber}
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">{order.carrier}</span>
                </div>
                
                <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                  {order.currentStatus === 'ready_for_store_pickup' ? (
                    <span className="text-emerald-700 flex items-center gap-2">
                      <Store className="w-6 h-6" />
                      ¡Tu paquete ya está en la Tienda listo para recoger!
                    </span>
                  ) : order.currentStatus === 'delivered' ? (
                    <span className="text-blue-700 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6" />
                      Paquete Entregado / Retirado
                    </span>
                  ) : order.currentStatus === 'out_for_delivery' ? (
                    <span className="text-[#b12704] flex items-center gap-2">
                      <Truck className="w-6 h-6 text-[#b12704]" />
                      En camino a la sucursal de destino
                    </span>
                  ) : (
                    <span className="text-amber-800 flex items-center gap-2">
                      <Package className="w-6 h-6" />
                      En preparación y tránsito inter-almacén
                    </span>
                  )}
                </h2>
              </div>

              {/* Delivery ETA Badge */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-right shrink-0">
                <span className="text-[11px] font-bold text-gray-600 block uppercase tracking-wider">
                  {isReadyAtStore ? 'Estado de Retiro' : 'Fecha estimada'}
                </span>
                <span className="text-sm sm:text-base font-black text-[#c7511f] flex items-center gap-1 justify-end">
                  <Clock className="w-4 h-4" />
                  {order.estimatedDeliveryDate}
                </span>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-gray-700">
                <span>Progreso del Envío</span>
                <span className="text-[#c7511f]">{progressPct}% completado</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-200">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 via-[#f3a847] to-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Step-by-Step Checkpoint Timeline */}
            <div className="space-y-4 pt-2">
              <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c7511f]" />
                <span>Historial Detallado de Puntos de Control</span>
              </h3>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
                {order.trackingSteps.map((step, idx) => {
                  const isDone = step.completed;
                  const isCurrent = step.current;

                  return (
                    <div key={idx} className="relative group">
                      {/* Timeline dot icon */}
                      <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 bg-white transition-colors ${
                        isCurrent
                          ? 'border-[#e77600] text-[#e77600] ring-4 ring-amber-100 scale-110'
                          : isDone
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-gray-300 text-transparent'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : isCurrent ? <div className="w-2 h-2 rounded-full bg-[#e77600]" /> : null}
                      </div>

                      {/* Timeline content */}
                      <div className={`p-3.5 rounded-xl border transition-all ${
                        isCurrent
                          ? 'bg-amber-50/70 border-amber-300 shadow-xs'
                          : isDone
                          ? 'bg-white border-gray-200'
                          : 'bg-gray-50/50 border-gray-100 opacity-60'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                          <h4 className={`text-sm font-bold ${isCurrent ? 'text-[#c7511f]' : isDone ? 'text-gray-900' : 'text-gray-500'}`}>
                            {step.title}
                          </h4>
                          <span className="text-xs font-medium text-gray-500">
                            {step.timestamp}
                          </span>
                        </div>

                        <p className="text-xs text-gray-700 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mt-2">
                          <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                          <span className="truncate">{step.location}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Digital Store Pickup Pass / QR Code, Store Info & Order Items (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* DIGITAL STORE PICKUP PASS (Pase de Retiro en Tienda) */}
          {isStorePickup && order.pickupStore && (
            <div className="bg-white rounded-2xl border-2 border-emerald-600 shadow-lg overflow-hidden">
              {/* Pass Header */}
              <div className="bg-emerald-700 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-300" />
                  <div>
                    <h3 className="font-bold text-sm leading-tight">Pase Digital de Retiro en Tienda</h3>
                    <p className="text-[10px] text-emerald-200">shopsespress Instant Pick-Up Pass</p>
                  </div>
                </div>
                <span className="bg-amber-400 text-gray-950 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                  Válido
                </span>
              </div>

              {/* Pass Body */}
              <div className="p-5 text-center space-y-4">
                
                {/* QR Code Container */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 inline-block shadow-inner">
                  {order.pickupQrCode ? (
                    <img
                      src={order.pickupQrCode}
                      alt="Código QR de retiro"
                      className="w-40 h-40 mx-auto object-contain mix-blend-multiply"
                    />
                  ) : (
                    <div className="w-40 h-40 bg-white border border-gray-300 flex items-center justify-center">
                      <QrCode className="w-24 h-24 text-gray-700" />
                    </div>
                  )}
                  <span className="text-[11px] font-mono font-bold text-gray-600 mt-2 block tracking-wider">
                    {order.pickupCode || 'AZON-PICK-8892'}
                  </span>
                </div>

                {/* Pickup PIN & Locker number */}
                <div className="grid grid-cols-2 gap-2 text-left">
                  <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                    <span className="text-[10px] uppercase font-bold text-gray-500 block">PIN de Retiro</span>
                    <span className="text-xl font-black font-mono text-[#b12704] tracking-widest">
                      {order.pickupPin || '4829'}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
                    <span className="text-[10px] uppercase font-bold text-gray-500 block">Casillero / Módulo</span>
                    <span className="text-xs font-bold text-gray-900 block truncate">
                      {order.pickupStore.lockerName || 'Locker Águila #14'}
                    </span>
                  </div>
                </div>

                {/* Store Pickup Location Details */}
                <div className="bg-gray-50 rounded-xl p-3 text-left space-y-2 border border-gray-200 text-xs">
                  <div className="flex items-start gap-2">
                    <Store className="w-4 h-4 text-[#f3a847] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">{order.pickupStore.name}</p>
                      <p className="text-gray-600 text-[11px]">{order.pickupStore.address}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-600">
                    <span>🕒 {order.pickupStore.hours}</span>
                    <span className="font-bold text-emerald-700">{order.pickupStore.pickupCounter}</span>
                  </div>
                </div>

                {/* Instructions */}
                <div className="text-left text-[11px] text-gray-600 bg-emerald-50/50 p-3 rounded-lg border border-emerald-200 space-y-1">
                  <p className="font-bold text-emerald-900">¿Cómo recoger tu paquete?</p>
                  <ol className="list-decimal pl-4 space-y-0.5">
                    <li>Dirígete a la sucursal seleccionada en el horario de atención.</li>
                    <li>Escanea este código QR en el escáner del casillero inteligente o preséntalo al personal del mostrador.</li>
                    <li>¡Toma tu paquete sellado y disfruta tu compra!</li>
                  </ol>
                </div>

                {/* Actions */}
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={handlePrintPass}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Imprimir Pase</span>
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`https://maps.google.com/?q=${order.pickupStore?.lat},${order.pickupStore?.lng}`);
                      showToast('Ubicación de la tienda copiada al portapapeles', 'info');
                    }}
                    className="flex-1 bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Ver en Mapa</span>
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* Package Items & Summary */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2 flex items-center justify-between">
              <span>Artículos en este paquete ({order.items.length})</span>
              <span className="text-xs text-gray-500 font-normal">Fecha: {order.date}</span>
            </h3>

            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <div key={item.productId} className="py-2.5 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1 border border-gray-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 line-clamp-1">{item.title}</p>
                    <p className="text-[11px] text-gray-500">
                      Cant: {item.quantity} {item.selectedColor ? `• Color: ${item.selectedColor}` : ''}
                    </p>
                    <p className="text-xs font-black text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment & Totals Breakdown */}
            <div className="bg-gray-50 rounded-xl p-3 text-xs space-y-1.5 border border-gray-100 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío / Retiro en tienda:</span>
                <span className="text-emerald-700 font-bold">{order.shippingCost === 0 ? 'GRATIS' : `$${order.shippingCost}`}</span>
              </div>
              <div className="flex justify-between">
                <span>IVA:</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Descuento:</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-sm text-gray-900 pt-1.5 border-t border-gray-200">
                <span>Total Cobrado:</span>
                <span className="text-[#b12704]">${order.total.toFixed(2)}</span>
              </div>
              <div className="pt-1 text-[11px] text-gray-500">
                Método: <strong>{order.paymentMethod.brand}</strong> {order.paymentMethod.last4 ? `(**** ${order.paymentMethod.last4})` : ''}
              </div>
            </div>
          </div>

          {/* Need Help Card */}
          <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-200 text-xs space-y-2 text-gray-700">
            <h4 className="font-bold text-gray-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#c7511f]" />
              <span>Soporte y Garantía shopsespress</span>
            </h4>
            <p className="text-[11px] leading-relaxed text-gray-600">
              ¿Tienes alguna duda sobre tu entrega o código de retiro? Nuestro centro de atención al cliente está disponible 24/7.
            </p>
            <div className="pt-1 flex items-center justify-between text-[#007185] font-semibold text-xs">
              <button 
                onClick={() => showToast('Conectando con asistente shopsespress...', 'info')}
                className="hover:underline"
              >
                Chat con Soporte
              </button>
              <span>•</span>
              <button 
                onClick={() => showToast('Política de 30 días de garantía activa', 'info')}
                className="hover:underline"
              >
                Devoluciones
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
