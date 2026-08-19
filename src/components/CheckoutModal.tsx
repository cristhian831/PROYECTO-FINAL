import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { DeliveryType, StoreLocation, Address } from '../types';
import { 
  X, 
  Check, 
  Store, 
  Truck, 
  CreditCard, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  Lock, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    cart,
    cartSubtotal,
    user,
    stores,
    selectedStore,
    setSelectedStore,
    createOrder,
    setActiveTab,
    setActiveTrackingOrder,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('store_pickup');
  const [chosenStore, setChosenStore] = useState<StoreLocation>(selectedStore);
  const [shippingSpeed, setShippingSpeed] = useState<'store_fast' | 'home_prime' | 'home_same_day'>('store_fast');
  const [paymentType, setPaymentType] = useState<'credit_card' | 'store_payment' | 'azon_pay'>('credit_card');
  const [cardHolder, setCardHolder] = useState(user?.name || 'Carlos Mendoza');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('883');
  const [orderProcessing, setOrderProcessing] = useState(false);

  if (!isCheckoutModalOpen) return null;

  const tax = Number((cartSubtotal * 0.16).toFixed(2));
  const shippingFee = shippingSpeed === 'home_same_day' ? 4.99 : 0;
  const total = Number((cartSubtotal + tax + shippingFee).toFixed(2));

  const handlePlaceOrder = () => {
    setOrderProcessing(true);
    setTimeout(() => {
      const newOrder = createOrder({
        deliveryType,
        pickupStore: deliveryType === 'store_pickup' ? chosenStore : undefined,
        shippingAddress: deliveryType === 'home_delivery' ? user?.addresses[0] : undefined,
        subtotal: cartSubtotal,
        tax,
        shippingCost: shippingFee,
        total,
        paymentMethod: {
          type: paymentType,
          last4: paymentType === 'credit_card' ? cardNumber.slice(-4).replace(/\s/g, '') || '4242' : undefined,
          brand: paymentType === 'credit_card' ? 'Visa Signature' : paymentType === 'azon_pay' ? 'shopsPay Saldo' : 'Pago en Mostrador',
        },
      });

      setOrderProcessing(false);
      setIsCheckoutModalOpen(false);
      setActiveTrackingOrder(newOrder);
      setActiveTab('tracking');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white text-gray-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Checkout Header */}
        <div className="bg-[#131921] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-3">
            <span className="font-black text-xl text-white">azon<span className="text-[#f3a847]">store</span></span>
            <span className="text-gray-400 text-sm hidden sm:inline">|</span>
            <div className="flex items-center gap-1 text-sm font-semibold text-gray-200">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Checkout Seguro</span>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutModalOpen(false)}
            className="text-gray-400 hover:text-white p-1 rounded-lg"
            aria-label="Cerrar checkout"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Multi-Step Breadcrumb Progress Bar */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-8 py-3">
          <div className="flex items-center justify-between max-w-2xl mx-auto text-xs sm:text-sm font-semibold">
            
            <button
              onClick={() => setCurrentStep(1)}
              className={`flex items-center gap-1.5 transition-colors ${
                currentStep >= 1 ? 'text-[#c7511f]' : 'text-gray-400'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep >= 1 ? 'bg-[#c7511f] text-white' : 'bg-gray-200 text-gray-600'
              }`}>1</span>
              <span>Entrega / Tienda</span>
            </button>

            <span className="text-gray-300">&gt;</span>

            <button
              onClick={() => setCurrentStep(2)}
              className={`flex items-center gap-1.5 transition-colors ${
                currentStep >= 2 ? 'text-[#c7511f]' : 'text-gray-400'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep >= 2 ? 'bg-[#c7511f] text-white' : 'bg-gray-200 text-gray-600'
              }`}>2</span>
              <span>Velocidad</span>
            </button>

            <span className="text-gray-300">&gt;</span>

            <button
              onClick={() => setCurrentStep(3)}
              className={`flex items-center gap-1.5 transition-colors ${
                currentStep >= 3 ? 'text-[#c7511f]' : 'text-gray-400'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep >= 3 ? 'bg-[#c7511f] text-white' : 'bg-gray-200 text-gray-600'
              }`}>3</span>
              <span>Pago</span>
            </button>

            <span className="text-gray-300">&gt;</span>

            <button
              onClick={() => setCurrentStep(4)}
              className={`flex items-center gap-1.5 transition-colors ${
                currentStep === 4 ? 'text-[#c7511f]' : 'text-gray-400'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep === 4 ? 'bg-[#c7511f] text-white' : 'bg-gray-200 text-gray-600'
              }`}>4</span>
              <span>Confirmar</span>
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="p-4 sm:p-8 flex-1 overflow-y-auto">
          
          {/* STEP 1: DELIVERY TYPE & STORE SELECTOR */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-900 mb-1">
                  1. Elige tu método de entrega
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Selecciona si prefieres recoger tu pedido en una sucursal o casillero de shopsespress o recibirlo en tu domicilio.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Option Store Pickup (FEATURED) */}
                <div
                  onClick={() => setDeliveryType('store_pickup')}
                  className={`p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    deliveryType === 'store_pickup'
                      ? 'border-[#e77600] bg-amber-50/50 shadow-md ring-1 ring-amber-300'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-amber-100 text-amber-900">
                          <Store className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm text-gray-900">Recoger en Tienda shopsespress</span>
                      </div>
                      <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                        Recomendado • GRATIS
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 mb-3">
                      Retira en el mostrador express o casillero inteligente con código QR. ¡Disponible en solo 2 horas!
                    </p>

                    {/* Store Picker Dropdown */}
                    <div className="space-y-1.5 pt-2 border-t border-gray-200">
                      <label className="text-[11px] font-bold uppercase text-gray-700 block">
                        Selecciona la sucursal de retiro:
                      </label>
                      <select
                        value={chosenStore.id}
                        onChange={(e) => {
                          const s = stores.find((st) => st.id === e.target.value);
                          if (s) {
                            setChosenStore(s);
                            setSelectedStore(s);
                          }
                        }}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f3a847]"
                      >
                        {stores.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.name} ({st.zone})
                          </option>
                        ))}
                      </select>

                      <div className="bg-white p-2.5 rounded-lg border border-gray-200 text-xs space-y-1 mt-2 text-gray-700">
                        <p className="font-medium text-gray-900">{chosenStore.address}</p>
                        <p className="text-gray-500 text-[11px]">🕒 {chosenStore.hours}</p>
                        {chosenStore.hasLockers && (
                          <p className="text-emerald-700 font-bold text-[11px]">
                            ✓ Equipado con {chosenStore.lockerName} para retiro 24/7
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Option Home Delivery */}
                <div
                  onClick={() => setDeliveryType('home_delivery')}
                  className={`p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    deliveryType === 'home_delivery'
                      ? 'border-[#e77600] bg-amber-50/50 shadow-md ring-1 ring-amber-300'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-blue-100 text-blue-900">
                          <Truck className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm text-gray-900">Envío a Domicilio</span>
                      </div>
                      <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                        Express
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 mb-3">
                      Entrega directa en la puerta de tu casa u oficina con chofer verificado shopsespress Logistics.
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-gray-200">
                      <label className="text-[11px] font-bold uppercase text-gray-700 block">
                        Dirección de entrega guardada:
                      </label>
                      <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs space-y-1">
                        <p className="font-bold text-gray-900">{user?.addresses[0]?.fullName || user?.name}</p>
                        <p className="text-gray-700">{user?.addresses[0]?.street || 'Av. Paseo de la Reforma 222'}</p>
                        <p className="text-gray-500">{user?.addresses[0]?.city || 'Ciudad de México'}, CP {user?.addresses[0]?.zipCode || '06600'}</p>
                        <p className="text-emerald-700 text-[11px] font-semibold">✓ Teléfono de contacto: {user?.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex justify-end pt-4 border-t border-gray-200">
                <button
                  id="checkout-step1-continue-btn"
                  onClick={() => setCurrentStep(2)}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-sm flex items-center gap-1.5"
                >
                  <span>Continuar a Velocidad de Envío</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: SHIPPING SPEED */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-900 mb-1">
                  2. Selecciona la velocidad de entrega
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  ¿Qué tan rápido necesitas tener tus artículos?
                </p>
              </div>

              <div className="space-y-3">
                {deliveryType === 'store_pickup' ? (
                  <label className={`flex items-start justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    shippingSpeed === 'store_fast' ? 'border-[#e77600] bg-amber-50/50' : 'border-gray-200 bg-white'
                  }`}>
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        checked={shippingSpeed === 'store_fast'}
                        onChange={() => setShippingSpeed('store_fast')}
                        className="mt-1 text-[#e77600] focus:ring-[#e77600]"
                      />
                      <div>
                        <p className="font-bold text-sm text-gray-900 flex items-center gap-2">
                          <span>Retiro Express en Tienda</span>
                          <span className="text-emerald-700 text-xs font-semibold bg-emerald-100 px-2 py-0.5 rounded">
                            Listo en 2 Horas
                          </span>
                        </p>
                        <p className="text-xs text-gray-600 mt-0.5">
                          Tus artículos se preparan de inmediato y se reservan en el casillero de <strong>{chosenStore.name}</strong>.
                        </p>
                      </div>
                    </div>
                    <span className="font-black text-emerald-700 text-sm">GRATIS</span>
                  </label>
                ) : (
                  <>
                    <label className={`flex items-start justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      shippingSpeed === 'home_prime' ? 'border-[#e77600] bg-amber-50/50' : 'border-gray-200 bg-white'
                    }`}>
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          checked={shippingSpeed === 'home_prime'}
                          onChange={() => setShippingSpeed('home_prime')}
                          className="mt-1 text-[#e77600] focus:ring-[#e77600]"
                        />
                        <div>
                          <p className="font-bold text-sm text-gray-900 flex items-center gap-2">
                            <span>Envío Express Estándar</span>
                            <span className="text-emerald-700 text-xs font-black bg-emerald-50 px-2 py-0.5 rounded">
                              Mañana antes de las 18:00
                            </span>
                          </p>
                          <p className="text-xs text-gray-600 mt-0.5">
                            Entrega asegurada con seguimiento satelital de la unidad shopsespress Logistics.
                          </p>
                        </div>
                      </div>
                      <span className="font-black text-emerald-700 text-sm">GRATIS</span>
                    </label>

                    <label className={`flex items-start justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      shippingSpeed === 'home_same_day' ? 'border-[#e77600] bg-amber-50/50' : 'border-gray-200 bg-white'
                    }`}>
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          checked={shippingSpeed === 'home_same_day'}
                          onChange={() => setShippingSpeed('home_same_day')}
                          className="mt-1 text-[#e77600] focus:ring-[#e77600]"
                        />
                        <div>
                          <p className="font-bold text-sm text-gray-900 flex items-center gap-2">
                            <span>Envío Mismo Día Ultra Rápido</span>
                            <span className="text-amber-700 text-xs font-black bg-amber-100 px-2 py-0.5 rounded">
                              Hoy antes de las 21:00 hrs
                            </span>
                          </p>
                          <p className="text-xs text-gray-600 mt-0.5">
                            Prioridad máxima en almacén y ruta directa a tu puerta.
                          </p>
                        </div>
                      </div>
                      <span className="font-black text-gray-900 text-sm">$4.99</span>
                    </label>
                  </>
                )}
              </div>

              <div className="flex justify-between pt-4 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="text-gray-600 hover:text-gray-900 font-semibold text-xs"
                >
                  Volver al paso 1
                </button>
                <button
                  id="checkout-step2-continue-btn"
                  onClick={() => setCurrentStep(3)}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-sm flex items-center gap-1.5"
                >
                  <span>Continuar a Método de Pago</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-900 mb-1">
                  3. Selecciona tu método de pago
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Todas las transacciones están encriptadas con cifrado bancario SSL de 256 bits.
                </p>
              </div>

              <div className="space-y-4">
                {/* Credit Card */}
                <label className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentType === 'credit_card' ? 'border-[#e77600] bg-amber-50/40' : 'border-gray-200 bg-white'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={paymentType === 'credit_card'}
                        onChange={() => setPaymentType('credit_card')}
                        className="text-[#e77600] focus:ring-[#e77600]"
                      />
                      <span className="font-bold text-sm text-gray-900 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                        Tarjeta de Crédito o Débito
                      </span>
                    </div>
                    <div className="flex gap-1 text-xs font-bold text-gray-500">
                      <span>VISA</span> • <span>MC</span> • <span>AMEX</span>
                    </div>
                  </div>

                  {paymentType === 'credit_card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-gray-200 text-xs animate-in fade-in">
                      <div className="sm:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-1">Nombre en la tarjeta:</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-2 font-medium text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-1">Número de tarjeta:</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-2 font-mono font-medium text-gray-900"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-1">Expira:</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 font-mono text-center text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-1">CVV / CVC:</label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 font-mono text-center text-gray-900"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                {/* shopsPay */}
                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentType === 'azon_pay' ? 'border-[#e77600] bg-amber-50/40' : 'border-gray-200 bg-white'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={paymentType === 'azon_pay'}
                      onChange={() => setPaymentType('azon_pay')}
                      className="text-[#e77600] focus:ring-[#e77600]"
                    />
                    <div>
                      <p className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        Saldo shopsPay / Tarjeta de Regalo
                      </p>
                      <p className="text-xs text-gray-500">Saldo disponible: $1,500.00 MXN</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    Disponible
                  </span>
                </label>

                {/* Store Cash Payment (If Store Pickup Selected) */}
                {deliveryType === 'store_pickup' && (
                  <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentType === 'store_payment' ? 'border-[#e77600] bg-amber-50/40' : 'border-gray-200 bg-white'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={paymentType === 'store_payment'}
                        onChange={() => setPaymentType('store_payment')}
                        className="text-[#e77600] focus:ring-[#e77600]"
                      />
                      <div>
                        <p className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                          <Store className="w-4 h-4 text-[#f3a847]" />
                          Pago en Efectivo o Tarjeta al Retirar en Sucursal
                        </p>
                        <p className="text-xs text-gray-500">Pagas en el mostrador al momento de recoger tus productos.</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                      En Mostrador
                    </span>
                  </label>
                )}
              </div>

              <div className="flex justify-between pt-4 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="text-gray-600 hover:text-gray-900 font-semibold text-xs"
                >
                  Volver a velocidad
                </button>
                <button
                  id="checkout-step3-continue-btn"
                  onClick={() => setCurrentStep(4)}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-sm flex items-center gap-1.5"
                >
                  <span>Revisar y Confirmar Pedido</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: FINAL REVIEW & ORDER PLACEMENT */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-900 mb-1">
                  4. Revisa tu pedido y confirma
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Al hacer clic en "Colocar Pedido", generaremos tu código de seguimiento y pase digital de retiro en tienda.
                </p>
              </div>

              {/* Summary Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                
                {/* Destination */}
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-1">
                  <span className="font-bold text-gray-900 uppercase text-[10px] tracking-wider block text-gray-500">
                    Destino de Entrega
                  </span>
                  {deliveryType === 'store_pickup' ? (
                    <>
                      <p className="font-bold text-gray-900 flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-[#e77600]" />
                        {chosenStore.name}
                      </p>
                      <p className="text-gray-600">{chosenStore.address}</p>
                      <p className="text-emerald-700 font-semibold">{chosenStore.pickupCounter}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-bold text-gray-900 flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-blue-600" />
                        {user?.addresses[0]?.fullName || user?.name}
                      </p>
                      <p className="text-gray-600">{user?.addresses[0]?.street}</p>
                      <p className="text-gray-500">{user?.addresses[0]?.city}, {user?.addresses[0]?.state}</p>
                    </>
                  )}
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-[#007185] hover:underline font-semibold pt-1 block"
                  >
                    Cambiar
                  </button>
                </div>

                {/* Method */}
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-1">
                  <span className="font-bold text-gray-900 uppercase text-[10px] tracking-wider block text-gray-500">
                    Método de Pago
                  </span>
                  <p className="font-bold text-gray-900">
                    {paymentType === 'credit_card' ? `Visa acabada en ${cardNumber.slice(-4)}` : paymentType === 'azon_pay' ? 'Saldo shopsPay' : 'Pago al Recoger en Mostrador'}
                  </p>
                  <p className="text-gray-600">Facturación a nombre de {user?.name}</p>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="text-[#007185] hover:underline font-semibold pt-1 block"
                  >
                    Cambiar
                  </button>
                </div>

                {/* Totals */}
                <div className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-200 space-y-1.5">
                  <span className="font-bold text-gray-900 uppercase text-[10px] tracking-wider block text-gray-500">
                    Resumen de Cobro
                  </span>
                  <div className="flex justify-between text-gray-700">
                    <span>Productos ({cart.length}):</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Envío:</span>
                    <span>{shippingFee === 0 ? 'GRATIS' : `$${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>IVA (16%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-black text-base text-[#b12704] pt-1 border-t border-amber-200">
                    <span>Total a Pagar:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

              </div>

              {/* Items in this order */}
              <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-3">
                <p className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                  Artículos incluidos en el envío:
                </p>
                <div className="divide-y divide-gray-100 max-h-48 overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div key={item.product.id} className="py-2 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-10 h-10 object-contain rounded bg-gray-50 p-1 border border-gray-100"
                        />
                        <div>
                          <p className="font-bold text-gray-900 line-clamp-1">{item.product.title}</p>
                          <p className="text-gray-500">Cant: {item.quantity} {item.selectedColor ? `• ${item.selectedColor}` : ''}</p>
                        </div>
                      </div>
                      <span className="font-black text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confirm Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Tu orden cuenta con Garantía de Satisfacción shopsespress A-to-Z</span>
                </div>

                <button
                  id="checkout-confirm-place-order-btn"
                  disabled={orderProcessing}
                  onClick={handlePlaceOrder}
                  className="w-full sm:w-auto bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] disabled:bg-gray-300 text-gray-950 font-black px-8 py-3.5 rounded-full text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {orderProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-gray-950 border-t-transparent rounded-full animate-spin" />
                      <span>Procesando compra segura...</span>
                    </div>
                  ) : (
                    <>
                      <span>Colocar Pedido y Ver Rastreo en Vivo</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
