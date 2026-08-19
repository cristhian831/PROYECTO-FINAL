import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  ShoppingCart, 
  PackageCheck, 
  X, 
  ArrowRight, 
  Sparkles, 
  Truck,
  Store
} from 'lucide-react';
import { ToastMessage } from '../types';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div 
      aria-live="polite" 
      aria-atomic="true"
      className="fixed bottom-4 right-3 sm:right-5 sm:bottom-5 z-[9999] flex flex-col gap-2.5 max-w-[94vw] sm:max-w-md w-full pointer-events-none"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => dismissToast(toast.id)} />
      ))}
    </div>
  );
};

interface ToastItemProps {
  toast: ToastMessage;
  onDismiss: () => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onDismiss }) => {
  const isCart = toast.type === 'cart';
  const isOrder = toast.type === 'order';
  const isWarning = toast.type === 'warning';
  const isInfo = toast.type === 'info';
  const isError = toast.type === 'error';

  return (
    <div
      id={`toast-${toast.id}`}
      role="alert"
      className={`pointer-events-auto relative overflow-hidden rounded-2xl shadow-2xl border transition-all duration-300 animate-in slide-in-from-right-5 fade-in ${
        isCart
          ? 'bg-[#131921] border-[#f3a847]/80 text-white ring-1 ring-[#f3a847]/40'
          : isOrder
          ? 'bg-[#0f172a] border-emerald-500/80 text-white ring-1 ring-emerald-400/40'
          : isWarning
          ? 'bg-amber-950 border-amber-500 text-amber-50'
          : isInfo
          ? 'bg-blue-950 border-blue-500 text-blue-50'
          : isError
          ? 'bg-red-950 border-red-500 text-red-50'
          : 'bg-[#131921] border-emerald-500/60 text-white'
      }`}
    >
      {/* Top Accent Stripe / Glow */}
      <div 
        className={`h-1 w-full ${
          isCart 
            ? 'bg-gradient-to-r from-[#ffd814] via-[#f3a847] to-[#e77600]' 
            : isOrder 
            ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300' 
            : isWarning 
            ? 'bg-amber-400' 
            : isInfo 
            ? 'bg-blue-400' 
            : isError 
            ? 'bg-red-400' 
            : 'bg-emerald-400'
        }`} 
      />

      <div className="p-3.5 sm:p-4">
        {/* CART TOAST VARIANT */}
        {isCart && (
          <div className="flex items-start gap-3">
            {/* Product Thumbnail */}
            {toast.image ? (
              <div className="relative w-14 h-14 rounded-xl bg-white p-1 shrink-0 overflow-hidden border border-gray-200 shadow-xs flex items-center justify-center">
                <img
                  src={toast.image}
                  alt={toast.text}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 bg-[#ffd814] text-gray-950 text-[9px] font-black px-1 rounded-tl-md">
                  {toast.badge || '+1'}
                </span>
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#ffd814] flex items-center justify-center shrink-0">
                <ShoppingCart className="w-5 h-5" />
              </div>
            )}

            {/* Content & Actions */}
            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center gap-1.5 mb-0.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <h4 className="text-xs font-black text-[#ffd814] uppercase tracking-wide truncate">
                  {toast.title || '¡Agregado al Carrito!'}
                </h4>
              </div>

              <p className="text-xs font-semibold text-gray-200 line-clamp-1 leading-snug">
                {toast.text}
              </p>

              {toast.price !== undefined && (
                <p className="text-[11px] text-gray-400 mt-0.5 font-mono">
                  Precio: <strong className="text-white">${toast.price.toFixed(2)} MXN</strong>
                </p>
              )}

              {/* Action Button */}
              {toast.actionLabel && toast.onAction && (
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toast.onAction?.();
                      onDismiss();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ffd814] hover:bg-[#f7ca00] active:scale-95 text-gray-950 font-bold rounded-lg text-xs transition-all shadow-xs cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>{toast.actionLabel}</span>
                    <ArrowRight className="w-3 h-3 ml-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ORDER CONFIRMATION TOAST VARIANT */}
        {isOrder && (
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/30 to-amber-500/30 text-emerald-300 border border-emerald-400/40 flex items-center justify-center shrink-0 shadow-inner">
              <PackageCheck className="w-6 h-6 stroke-[2.2]" />
            </div>

            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center gap-1.5 mb-0.5">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <h4 className="text-xs font-black text-emerald-300 uppercase tracking-wide truncate">
                  {toast.title || '¡Pedido Confirmado!'}
                </h4>
              </div>

              <p className="text-xs font-medium text-gray-200 leading-snug">
                {toast.text}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px]">
                {toast.trackingNumber && (
                  <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-amber-200 font-bold">
                    #{toast.trackingNumber}
                  </span>
                )}
                {toast.badge && (
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold text-[10px]">
                    {toast.badge}
                  </span>
                )}
                {toast.price !== undefined && (
                  <span className="font-bold text-white font-mono">
                    Total: ${toast.price.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Action Button */}
              {toast.actionLabel && toast.onAction && (
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toast.onAction?.();
                      onDismiss();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-400 hover:bg-emerald-300 active:scale-95 text-gray-950 font-black rounded-lg text-xs transition-all shadow-sm cursor-pointer"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>{toast.actionLabel}</span>
                    <ArrowRight className="w-3 h-3 ml-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* GENERIC TOAST VARIANT (Success, Warning, Info, Error) */}
        {!isCart && !isOrder && (
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">
              {isWarning ? (
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              ) : isInfo ? (
                <Info className="w-5 h-5 text-blue-400" />
              ) : isError ? (
                <AlertTriangle className="w-5 h-5 text-red-400" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              )}
            </div>

            <div className="flex-1 min-w-0 pr-6">
              {toast.title && (
                <h4 className="text-xs font-bold text-white mb-0.5">
                  {toast.title}
                </h4>
              )}
              <p className="text-xs sm:text-sm font-medium text-gray-100 leading-snug">
                {toast.text}
              </p>

              {toast.actionLabel && toast.onAction && (
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      toast.onAction?.();
                      onDismiss();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#ffd814] hover:underline cursor-pointer"
                  >
                    <span>{toast.actionLabel}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Dismiss Close 'X' Button */}
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-2.5 right-2.5 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Cerrar notificación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
