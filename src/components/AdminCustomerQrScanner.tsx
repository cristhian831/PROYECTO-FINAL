import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Order, Product, TrackingStatus } from '../types';
import { 
  QrCode, 
  Camera, 
  CameraOff, 
  Search, 
  User, 
  Package, 
  ShoppingBag, 
  CheckCircle2, 
  Store, 
  Truck, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  Printer, 
  ExternalLink, 
  Sparkles, 
  RotateCcw, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  Copy, 
  ChevronRight,
  Eye,
  Check,
  RefreshCw,
  SlidersHorizontal,
  FileText
} from 'lucide-react';

interface ScannedCustomerData {
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  orders: Order[];
  products: {
    product: Product | null;
    productId: string;
    title: string;
    image: string;
    price: number;
    quantity: number;
    selectedColor?: string;
    orderId: string;
    trackingNumber: string;
    orderDate: string;
    deliveryType: string;
    pickupStoreName?: string;
    status: TrackingStatus;
  }[];
  totalSpent: number;
  totalItemsCount: number;
  pendingPickups: number;
}

export const AdminCustomerQrScanner: React.FC = () => {
  const { 
    orders, 
    products, 
    updateOrderStatus, 
    setSelectedProduct, 
    setActiveTab, 
    showToast,
    stores
  } = useStore();

  // Scanner Modes: 'camera' | 'manual' | 'recent'
  const [scanMode, setScanMode] = useState<'camera' | 'manual'>('camera');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualCodeInput, setManualCodeInput] = useState('');
  const [scanSuccessFeedback, setScanSuccessFeedback] = useState(false);

  // Selected / Currently Scanned Customer
  const [scannedCustomer, setScannedCustomer] = useState<ScannedCustomerData | null>(null);
  const [recentScans, setRecentScans] = useState<{ id: string; name: string; email: string; timestamp: string }[]>([]);
  const [productViewFilter, setProductViewFilter] = useState<'all' | 'pending' | 'delivered'>('all');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Stop camera helper
  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  // Start camera helper
  const startCamera = async () => {
    setCameraError(null);
    stopCamera();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('La cámara no es compatible con este navegador.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: cameraFacing,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError(
        err.name === 'NotAllowedError'
          ? 'Permiso de cámara denegado. Puedes usar la búsqueda manual o los botones de prueba rápida.'
          : 'No se pudo acceder a la cámara de este dispositivo. Usa la búsqueda por código o botones de prueba.'
      );
      setIsCameraActive(false);
    }
  };

  useEffect(() => {
    if (scanMode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [scanMode, cameraFacing]);

  // Function to process QR string or query
  const processQrCode = (rawCode: string) => {
    if (!rawCode || !rawCode.trim()) return;
    const cleanCode = rawCode.trim();

    // Look for matches across orders
    // Formats supported:
    // 1. CUSTOMER:user-id:email:name
    // 2. SHP-PICK-8892-STORE001 (Pickup QR)
    // 3. SHP-PICK-8892 (Pickup code)
    // 4. SHP-783921-MX (Tracking number)
    // 5. Customer Email or Name or PIN

    let matchedOrders: Order[] = [];
    let targetCustomerName = '';
    let targetCustomerEmail = '';
    let targetCustomerId = '';
    let targetCustomerPhone = '';

    if (cleanCode.startsWith('CUSTOMER:')) {
      const parts = cleanCode.split(':');
      targetCustomerId = parts[1] || '';
      targetCustomerEmail = decodeURIComponent(parts[2] || '');
      targetCustomerName = decodeURIComponent(parts[3] || '');

      matchedOrders = orders.filter((o) => 
        (targetCustomerId && o.customerId === targetCustomerId) ||
        (targetCustomerEmail && o.customerEmail?.toLowerCase() === targetCustomerEmail.toLowerCase())
      );
    } else {
      // Find matching order by QR URL, pickup code, PIN, tracking number, customer email, customer name
      const foundByQrUrl = orders.find((o) => o.pickupQrCode && o.pickupQrCode.includes(cleanCode));
      const foundByTracking = orders.find((o) => o.trackingNumber.toLowerCase() === cleanCode.toLowerCase());
      const foundByPickupCode = orders.find((o) => o.pickupCode?.toLowerCase() === cleanCode.toLowerCase() || (o.pickupCode && cleanCode.includes(o.pickupCode)));
      const foundByPin = orders.find((o) => o.pickupPin === cleanCode);
      const foundByCustomerEmail = orders.filter((o) => o.customerEmail?.toLowerCase().includes(cleanCode.toLowerCase()));
      const foundByCustomerName = orders.filter((o) => o.customerName?.toLowerCase().includes(cleanCode.toLowerCase()));

      if (foundByQrUrl) {
        matchedOrders = orders.filter((o) => o.customerEmail === foundByQrUrl.customerEmail || o.customerId === foundByQrUrl.customerId);
        targetCustomerName = foundByQrUrl.customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByQrUrl.customerEmail || '';
        targetCustomerId = foundByQrUrl.customerId || '';
        targetCustomerPhone = foundByQrUrl.customerPhone || '';
      } else if (foundByTracking) {
        matchedOrders = orders.filter((o) => o.customerEmail === foundByTracking.customerEmail || o.customerId === foundByTracking.customerId);
        targetCustomerName = foundByTracking.customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByTracking.customerEmail || '';
        targetCustomerId = foundByTracking.customerId || '';
        targetCustomerPhone = foundByTracking.customerPhone || '';
      } else if (foundByPickupCode) {
        matchedOrders = orders.filter((o) => o.customerEmail === foundByPickupCode.customerEmail || o.customerId === foundByPickupCode.customerId);
        targetCustomerName = foundByPickupCode.customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByPickupCode.customerEmail || '';
        targetCustomerId = foundByPickupCode.customerId || '';
        targetCustomerPhone = foundByPickupCode.customerPhone || '';
      } else if (foundByPin) {
        matchedOrders = orders.filter((o) => o.customerEmail === foundByPin.customerEmail || o.customerId === foundByPin.customerId);
        targetCustomerName = foundByPin.customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByPin.customerEmail || '';
        targetCustomerId = foundByPin.customerId || '';
        targetCustomerPhone = foundByPin.customerPhone || '';
      } else if (foundByCustomerEmail.length > 0) {
        matchedOrders = foundByCustomerEmail;
        targetCustomerName = foundByCustomerEmail[0].customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByCustomerEmail[0].customerEmail || '';
        targetCustomerId = foundByCustomerEmail[0].customerId || '';
        targetCustomerPhone = foundByCustomerEmail[0].customerPhone || '';
      } else if (foundByCustomerName.length > 0) {
        matchedOrders = foundByCustomerName;
        targetCustomerName = foundByCustomerName[0].customerName || 'Cliente shopsespress';
        targetCustomerEmail = foundByCustomerName[0].customerEmail || '';
        targetCustomerId = foundByCustomerName[0].customerId || '';
        targetCustomerPhone = foundByCustomerName[0].customerPhone || '';
      }
    }

    // If still no direct match, check if searching for Carlos or default orders
    if (matchedOrders.length === 0) {
      if (cleanCode.toLowerCase().includes('carlos') || cleanCode.toLowerCase().includes('mendoza') || cleanCode.includes('8892')) {
        matchedOrders = orders.filter((o) => o.customerId === 'user-carlos-01' || o.customerName?.includes('Carlos'));
        targetCustomerName = 'Carlos Mendoza';
        targetCustomerEmail = 'carlos.mendoza@shopsespress.com';
        targetCustomerId = 'user-carlos-01';
        targetCustomerPhone = '+52 55 1234 5678';
      } else if (cleanCode.toLowerCase().includes('mariana') || cleanCode.includes('4491')) {
        matchedOrders = orders.filter((o) => o.customerId === 'user-mariana-02' || o.customerName?.includes('Mariana'));
        targetCustomerName = 'Mariana Silva Robledo';
        targetCustomerEmail = 'mariana.silva@email.com';
        targetCustomerId = 'user-mariana-02';
        targetCustomerPhone = '+52 55 9876 5432';
      }
    }

    if (matchedOrders.length === 0) {
      showToast(`No se encontraron pedidos con el código: ${cleanCode}`, 'warning');
      return;
    }

    // Extract all items from matched orders
    const allCustomerProducts: ScannedCustomerData['products'] = [];
    let totalSpent = 0;
    let totalItemsCount = 0;
    let pendingPickups = 0;

    matchedOrders.forEach((ord) => {
      totalSpent += ord.total;
      if (ord.currentStatus === 'ready_for_store_pickup') {
        pendingPickups += 1;
      }

      ord.items.forEach((item) => {
        totalItemsCount += item.quantity;
        const catalogProd = products.find((p) => p.id === item.productId) || null;
        allCustomerProducts.push({
          product: catalogProd,
          productId: item.productId,
          title: item.title,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          selectedColor: item.selectedColor,
          orderId: ord.id,
          trackingNumber: ord.trackingNumber,
          orderDate: ord.date,
          deliveryType: ord.deliveryType,
          pickupStoreName: ord.pickupStore?.name,
          status: ord.currentStatus,
        });
      });
    });

    const finalCustomerData: ScannedCustomerData = {
      customerId: targetCustomerId || matchedOrders[0]?.customerId || 'user-scanned',
      customerName: targetCustomerName || matchedOrders[0]?.customerName || 'Cliente shopsespress',
      customerEmail: targetCustomerEmail || matchedOrders[0]?.customerEmail || 'cliente@shopsespress.com',
      customerPhone: targetCustomerPhone || matchedOrders[0]?.customerPhone,
      orders: matchedOrders,
      products: allCustomerProducts,
      totalSpent,
      totalItemsCount,
      pendingPickups,
    };

    setScannedCustomer(finalCustomerData);
    setScanSuccessFeedback(true);
    setTimeout(() => setScanSuccessFeedback(false), 2000);

    // Add to recent scans
    setRecentScans((prev) => {
      const filtered = prev.filter((r) => r.email !== finalCustomerData.customerEmail);
      return [
        {
          id: finalCustomerData.customerId,
          name: finalCustomerData.customerName,
          email: finalCustomerData.customerEmail,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...filtered,
      ].slice(0, 5);
    });

    showToast(`✓ QR Escaneado: ${finalCustomerData.customerName} (${allCustomerProducts.length} productos detectados)`, 'success');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processQrCode(manualCodeInput);
  };

  // Quick action: deliver order
  const handleDeliverOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'delivered');
    if (scannedCustomer) {
      setScannedCustomer((prev) => {
        if (!prev) return null;
        const updatedOrders = prev.orders.map((o) => (o.id === orderId ? { ...o, currentStatus: 'delivered' as TrackingStatus } : o));
        const updatedProducts = prev.products.map((p) => (p.orderId === orderId ? { ...p, status: 'delivered' as TrackingStatus } : p));
        return {
          ...prev,
          orders: updatedOrders,
          products: updatedProducts,
          pendingPickups: Math.max(0, prev.pendingPickups - 1),
        };
      });
    }
    showToast('✓ Pedido marcado como ENTREGADO al cliente.', 'success');
  };

  // Quick action: set ready at store
  const handleReadyAtStore = (orderId: string) => {
    updateOrderStatus(orderId, 'ready_for_store_pickup');
    if (scannedCustomer) {
      setScannedCustomer((prev) => {
        if (!prev) return null;
        const updatedOrders = prev.orders.map((o) => (o.id === orderId ? { ...o, currentStatus: 'ready_for_store_pickup' as TrackingStatus } : o));
        const updatedProducts = prev.products.map((p) => (p.orderId === orderId ? { ...p, status: 'ready_for_store_pickup' as TrackingStatus } : p));
        return {
          ...prev,
          orders: updatedOrders,
          products: updatedProducts,
          pendingPickups: prev.pendingPickups + 1,
        };
      });
    }
    showToast('🏬 Pedido marcado como LISTO PARA RETIRO en casillero/mostrador.', 'info');
  };

  // Filter products in view
  const filteredCustomerProducts = scannedCustomer?.products.filter((p) => {
    if (productViewFilter === 'pending') return p.status !== 'delivered';
    if (productViewFilter === 'delivered') return p.status === 'delivered';
    return true;
  }) || [];

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-r from-purple-950 via-[#1c1d2e] to-[#131921] rounded-2xl p-5 sm:p-6 text-white shadow-lg border border-purple-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-[#ffd814] shadow-md shrink-0">
            <QrCode className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-[#ffd814] text-gray-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Lector de Mostrador & Casillero
              </span>
              <span className="bg-purple-800/80 text-purple-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-600/40">
                Verificación Instantánea
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1">
              Escáner QR de Clientes & Consulta de Productos
            </h2>
            <p className="text-xs sm:text-sm text-purple-200 mt-0.5">
              Escanea el código QR o pase digital del cliente para consultar al instante todos sus productos comprados, pedidos pendientes y realizar entregas en mostrador.
            </p>
          </div>
        </div>

        {/* Quick Mode Switcher */}
        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-xl border border-white/10 shrink-0">
          <button
            id="admin-scanner-cam-tab"
            onClick={() => setScanMode('camera')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              scanMode === 'camera'
                ? 'bg-[#ffd814] text-gray-950 shadow-sm'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Cámara en Vivo</span>
          </button>
          <button
            id="admin-scanner-manual-tab"
            onClick={() => setScanMode('manual')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              scanMode === 'manual'
                ? 'bg-[#ffd814] text-gray-950 shadow-sm'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Búsqueda Manual</span>
          </button>
        </div>
      </div>

      {/* Grid: Scanner Viewport & Quick Demo Presets (Left: 5 cols, Right: 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SCANNER INTERFACE (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden p-4 sm:p-5 space-y-4">
            
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm text-gray-900 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-purple-700" />
                <span>Lector Óptico de Código QR</span>
              </h3>
              {isCameraActive && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Cámara Activa
                </span>
              )}
            </div>

            {/* Viewfinder Window */}
            {scanMode === 'camera' ? (
              <div className="relative w-full aspect-square sm:aspect-[4/3] bg-gray-950 rounded-xl overflow-hidden flex items-center justify-center border-2 border-purple-900/40 shadow-inner">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />

                {/* Scanning HUD Overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6">
                  {/* Central QR Target Box */}
                  <div className={`relative w-48 h-48 border-2 rounded-2xl transition-all duration-300 ${
                    scanSuccessFeedback
                      ? 'border-emerald-400 bg-emerald-500/20 scale-105'
                      : 'border-amber-400/80 bg-black/20'
                  }`}>
                    {/* Corner Accent Markers */}
                    <div className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-[#ffd814] rounded-tl-lg" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-[#ffd814] rounded-tr-lg" />
                    <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-[#ffd814] rounded-bl-lg" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-[#ffd814] rounded-br-lg" />

                    {/* Animated Laser Scan Line */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#ffd814] to-transparent shadow-[0_0_8px_#ffd814] animate-bounce duration-1000 mt-24" />
                  </div>
                </div>

                {/* Camera Controls Overlay */}
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between pointer-events-auto bg-black/60 backdrop-blur-xs p-2 rounded-xl border border-white/10 text-white text-xs">
                  <span className="text-[11px] text-gray-300 font-medium pl-1">
                    Apunta al código QR del cliente
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setCameraFacing((prev) => (prev === 'environment' ? 'user' : 'environment'))}
                      className="p-1.5 hover:bg-white/20 rounded-lg text-gray-200 hover:text-white transition-colors cursor-pointer"
                      title="Girar Cámara"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={isCameraActive ? stopCamera : startCamera}
                      className="p-1.5 hover:bg-white/20 rounded-lg text-gray-200 hover:text-white transition-colors cursor-pointer"
                      title={isCameraActive ? 'Apagar Cámara' : 'Encender Cámara'}
                    >
                      {isCameraActive ? <CameraOff className="w-3.5 h-3.5 text-red-400" /> : <Camera className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  </div>
                </div>

                {cameraError && (
                  <div className="absolute inset-0 bg-gray-900/90 flex flex-col items-center justify-center p-4 text-center text-white space-y-2">
                    <AlertCircle className="w-8 h-8 text-amber-400" />
                    <p className="text-xs font-bold text-gray-200 max-w-xs">{cameraError}</p>
                    <button
                      onClick={startCamera}
                      className="bg-[#ffd814] text-gray-950 font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-[#f7ca00] cursor-pointer"
                    >
                      Reintentar Cámara
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleManualSubmit} className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Ingresa número de guía, código de retiro, PIN o email..."
                    value={manualCodeInput}
                    onChange={(e) => setManualCodeInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:scale-98 text-gray-950 font-black py-2.5 rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Buscar Cliente & Ver Productos</span>
                </button>
              </form>
            )}

            {/* Quick Demo Scan Buttons */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                Simulación de Escaneo Rápido (Pruebas con 1 Clic):
              </span>
              <div className="space-y-1.5">
                <button
                  onClick={() => processQrCode('SHP-PICK-8892-STORE001')}
                  className="w-full text-left bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-950 p-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <QrCode className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                    <span>Pase Retiro #SHP-783921 (Carlos Mendoza)</span>
                  </span>
                  <span className="text-[10px] bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded font-black">
                    Escanear
                  </span>
                </button>

                <button
                  onClick={() => processQrCode('SHP-PICK-9411-POLANCO')}
                  className="w-full text-left bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 p-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <QrCode className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>Locker Polanco #SHP-992144 (Carlos Mendoza)</span>
                  </span>
                  <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-black">
                    Escanear
                  </span>
                </button>

                <button
                  onClick={() => processQrCode('SHP-PICK-4491-COYOACAN')}
                  className="w-full text-left bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 p-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <QrCode className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Pase Retiro #SHP-334182 (Mariana Silva)</span>
                  </span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-black">
                    Escanear
                  </span>
                </button>

                <button
                  onClick={() => processQrCode('CUSTOMER:user-carlos-01:carlos.mendoza@shopsespress.com:Carlos%20Mendoza')}
                  className="w-full text-left bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-950 p-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                    <span>Credencial de Cliente (Carlos Mendoza)</span>
                  </span>
                  <span className="text-[10px] bg-blue-200 text-blue-900 px-1.5 py-0.5 rounded font-black">
                    Escanear
                  </span>
                </button>
              </div>
            </div>

            {/* Recent Scans Strip */}
            {recentScans.length > 0 && (
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Clientes Escaneados Recientemente:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recentScans.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => processQrCode(r.email)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <User className="w-3 h-3 text-gray-500" />
                      <span>{r.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">({r.timestamp})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* CUSTOMER DETAILS & PRODUCTS BREAKDOWN (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {scannedCustomer ? (
            <div className="space-y-5 animate-fadeIn">
              
              {/* Scanned Customer Identity Card */}
              <div className="bg-white rounded-2xl border-2 border-purple-600 shadow-md p-5 sm:p-6 space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-purple-900 text-amber-400 border border-amber-400/40 flex items-center justify-center font-black text-2xl shadow-sm shrink-0">
                      {scannedCustomer.customerName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg sm:text-xl font-black text-gray-900">
                          {scannedCustomer.customerName}
                        </h3>
                        <span className="bg-purple-100 text-purple-900 border border-purple-300 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Cliente Verificado
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600 mt-0.5 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-gray-400" />
                          <span>{scannedCustomer.customerEmail}</span>
                        </span>
                        {scannedCustomer.customerPhone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-gray-400" />
                            <span>{scannedCustomer.customerPhone}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        window.print();
                        showToast('Imprimiendo resumen de productos del cliente...', 'info');
                      }}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Imprimir Ficha</span>
                    </button>
                    <button
                      onClick={() => setScannedCustomer(null)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold p-2 rounded-xl transition-colors cursor-pointer"
                      title="Cerrar Ficha"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Customer Metrics Summary Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-purple-50/70 p-3 rounded-xl border border-purple-100">
                    <span className="text-[10px] uppercase font-bold text-purple-900 block">Total Pedidos</span>
                    <span className="text-lg font-black text-purple-950">{scannedCustomer.orders.length}</span>
                  </div>

                  <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100">
                    <span className="text-[10px] uppercase font-bold text-emerald-900 block">Productos Comprados</span>
                    <span className="text-lg font-black text-emerald-950">{scannedCustomer.totalItemsCount}</span>
                  </div>

                  <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-100">
                    <span className="text-[10px] uppercase font-bold text-blue-900 block">Total Facturado</span>
                    <span className="text-lg font-black text-blue-950">${scannedCustomer.totalSpent.toFixed(2)}</span>
                  </div>

                  <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-100">
                    <span className="text-[10px] uppercase font-bold text-amber-900 block">Pendientes de Retiro</span>
                    <span className="text-lg font-black text-amber-950">{scannedCustomer.pendingPickups}</span>
                  </div>
                </div>

              </div>

              {/* ALL PRODUCTS OF THIS CUSTOMER (VISTA DE PRODUCTOS) */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                  <div>
                    <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-purple-700" />
                      <span>Todos los Productos del Cliente ({scannedCustomer.products.length})</span>
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Listado consolidado de artículos adquiridos por el cliente con su estado de entrega actual.
                    </p>
                  </div>

                  {/* Filter Sub-Tabs */}
                  <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold shrink-0">
                    <button
                      onClick={() => setProductViewFilter('all')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        productViewFilter === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Todos ({scannedCustomer.products.length})
                    </button>
                    <button
                      onClick={() => setProductViewFilter('pending')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        productViewFilter === 'pending' ? 'bg-white text-amber-800 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      En Proceso ({scannedCustomer.products.filter(p => p.status !== 'delivered').length})
                    </button>
                    <button
                      onClick={() => setProductViewFilter('delivered')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        productViewFilter === 'delivered' ? 'bg-white text-emerald-800 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Entregados ({scannedCustomer.products.filter(p => p.status === 'delivered').length})
                    </button>
                  </div>
                </div>

                {/* Products Grid */}
                <div className="divide-y divide-gray-100">
                  {filteredCustomerProducts.map((p, idx) => (
                    <div key={`${p.orderId}-${p.productId}-${idx}`} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                      
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-16 h-16 object-contain bg-gray-50 rounded-xl p-1.5 border border-gray-200 shrink-0"
                        />
                        <div className="space-y-1 min-w-0">
                          <p className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-2">
                            {p.title}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                            <span className="font-black text-gray-900">${p.price.toFixed(2)}</span>
                            <span>•</span>
                            <span>Cant: <strong>{p.quantity}</strong></span>
                            {p.selectedColor && (
                              <>
                                <span>•</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[11px]">{p.selectedColor}</span>
                              </>
                            )}
                            <span>•</span>
                            <span className="font-mono text-[11px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
                              Guía: {p.trackingNumber}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500">
                            Comprado el: {p.orderDate} • {p.deliveryType === 'store_pickup' ? `Retiro en: ${p.pickupStoreName || 'Tienda'}` : 'Entrega a Domicilio'}
                          </p>
                        </div>
                      </div>

                      {/* Status & Quick Dispatch Controls */}
                      <div className="flex items-center sm:flex-col sm:items-end justify-between gap-2 shrink-0">
                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                          p.status === 'delivered' ? 'bg-blue-100 text-blue-900 border border-blue-200' :
                          p.status === 'ready_for_store_pickup' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' :
                          'bg-amber-100 text-amber-900 border border-amber-200'
                        }`}>
                          {p.status === 'delivered' ? <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> :
                           p.status === 'ready_for_store_pickup' ? <Store className="w-3.5 h-3.5 text-emerald-700" /> :
                           <Truck className="w-3.5 h-3.5 text-amber-700" />}
                          <span>
                            {p.status === 'delivered' ? 'Entregado' :
                             p.status === 'ready_for_store_pickup' ? 'Listo en Tienda' :
                             p.status === 'out_for_delivery' ? 'En Reparto' : 'En Preparación'}
                          </span>
                        </span>

                        {p.product && (
                          <button
                            onClick={() => {
                              setSelectedProduct(p.product!);
                              setActiveTab('catalog');
                            }}
                            className="text-[11px] font-bold text-[#007185] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Ver en Catálogo</span>
                          </button>
                        )}
                      </div>

                    </div>
                  ))}
                </div>

              </div>

              {/* INDIVIDUAL ORDERS SUMMARY & RAPID DISPATCH (PEDIDOS ASOCIADOS) */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
                <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
                  <Package className="w-5 h-5 text-purple-700" />
                  <span>Pedidos Activos & Operaciones de Entrega</span>
                </h3>

                <div className="space-y-3">
                  {scannedCustomer.orders.map((ord) => (
                    <div 
                      key={ord.id}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        ord.currentStatus === 'ready_for_store_pickup'
                          ? 'border-emerald-500 bg-emerald-50/30'
                          : ord.currentStatus === 'delivered'
                          ? 'border-gray-200 bg-gray-50/50'
                          : 'border-amber-300 bg-amber-50/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-200/80 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-black text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-200">
                              #{ord.trackingNumber}
                            </span>
                            <span className="text-gray-400">•</span>
                            <span className="font-bold text-gray-700">{ord.date}</span>
                          </div>
                          <p className="text-[11px] text-gray-600 mt-0.5">
                            {ord.deliveryType === 'store_pickup'
                              ? `🏬 Retiro en Mostrador: ${ord.pickupStore?.name} (PIN: ${ord.pickupPin || '4829'})`
                              : `🏠 Envío a Domicilio: ${ord.shippingAddress?.street}, ${ord.shippingAddress?.city}`}
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-black text-gray-900">${ord.total.toFixed(2)}</span>
                          <span className="text-[10px] text-gray-500 block">
                            {ord.paymentMethod.brand} {ord.paymentMethod.last4 ? `(**** ${ord.paymentMethod.last4})` : ''}
                          </span>
                        </div>
                      </div>

                      {/* Rapid In-Store Delivery Buttons */}
                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-gray-500 font-medium">Estado actual:</span>
                          <span className="font-bold text-gray-900 uppercase text-[11px]">
                            {ord.currentStatus}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          {ord.currentStatus !== 'delivered' && (
                            <button
                              onClick={() => handleDeliverOrder(ord.id)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Confirmar Entrega en Mano</span>
                            </button>
                          )}

                          {ord.currentStatus !== 'ready_for_store_pickup' && ord.currentStatus !== 'delivered' && (
                            <button
                              onClick={() => handleReadyAtStore(ord.id)}
                              className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                            >
                              <Store className="w-3.5 h-3.5" />
                              <span>Depositar en Casillero</span>
                            </button>
                          )}

                          <button
                            onClick={() => {
                              showToast(`Imprimiendo ticket de entrega para guía: ${ord.trackingNumber}`, 'info');
                            }}
                            className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-gray-500" />
                            <span>Ticket Salida</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-xs space-y-4">
              <div className="w-20 h-20 bg-purple-50 border border-purple-200 rounded-3xl flex items-center justify-center mx-auto text-purple-700">
                <QrCode className="w-10 h-10" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h3 className="text-lg font-black text-gray-900">
                  Ningún cliente escaneado todavía
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Apunta la cámara al código QR de la aplicación del cliente, o presiona cualquiera de los <strong>botones de prueba rápida</strong> a la izquierda para cargar la ficha completa de productos y compras al instante.
                </p>
              </div>

              <div className="pt-3 flex items-center justify-center gap-3">
                <button
                  onClick={() => processQrCode('SHP-PICK-8892-STORE001')}
                  className="bg-[#ffd814] hover:bg-[#f7ca00] active:scale-98 text-gray-950 font-black px-4 py-2 rounded-xl text-xs shadow-sm flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Probar Escaneo con Carlos Mendoza</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
