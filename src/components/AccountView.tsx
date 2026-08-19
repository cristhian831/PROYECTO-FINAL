import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  User as UserIcon, 
  MapPin, 
  Store, 
  ShieldCheck, 
  Package, 
  CreditCard, 
  Bell, 
  Plus, 
  Trash2,
  Check,
  Sparkles,
  SlidersHorizontal,
  QrCode,
  Printer,
  Copy
} from 'lucide-react';

export const AccountView: React.FC = () => {
  const { 
    user, 
    isAdminUser,
    setUser, 
    stores, 
    selectedStore, 
    setSelectedStore, 
    setActiveTab, 
    orders, 
    showToast,
    setIsAuthModalOpen,
    setAuthModalMode,
  } = useStore();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [userName, setUserName] = useState(user?.name || '');
  const [userPhone, setUserPhone] = useState(user?.phone || '');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newZip, setNewZip] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);

  if (!user) {
    return (
      <div className="max-w-lg mx-auto my-12 p-8 bg-white rounded-2xl border border-gray-200 shadow-sm text-center space-y-5">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-800">
          <UserIcon className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-900">Accede a tu cuenta de usuario</h2>
          <p className="text-xs text-gray-600 mt-1 max-w-sm mx-auto">
            Inicia sesión o regístrate para administrar tus direcciones de entrega, sucursal preferida de retiro y métodos de pago.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            id="account-view-login-btn"
            onClick={() => {
              setAuthModalMode('login');
              setIsAuthModalOpen(true);
            }}
            className="flex-1 bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] text-gray-950 font-bold py-2.5 px-4 rounded-xl text-sm shadow-xs transition-colors"
          >
            Iniciar Sesión
          </button>
          <button
            id="account-view-register-btn"
            onClick={() => {
              setAuthModalMode('register');
              setIsAuthModalOpen(true);
            }}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-2.5 px-4 rounded-xl text-sm border border-gray-300 transition-colors"
          >
            Crear Cuenta Nueva
          </button>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Compras seguras y garantía shopsespress A-to-Z</span>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => (prev ? { ...prev, name: userName, phone: userPhone } : null));
    setIsEditingProfile(false);
    showToast('Perfil actualizado correctamente', 'success');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet || !newCity) return;
    const newAddr = {
      id: `addr-${Date.now()}`,
      label: 'Nueva Dirección',
      fullName: user.name,
      street: newStreet,
      city: newCity,
      state: 'CDMX',
      zipCode: newZip || '06600',
      country: 'México',
      isDefault: false,
    };
    setUser((prev) => (prev ? { ...prev, addresses: [...prev.addresses, newAddr] } : null));
    setNewStreet('');
    setNewCity('');
    setNewZip('');
    setShowAddAddress(false);
    showToast('Dirección agregada a tu cuenta', 'success');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Account Header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-full font-black text-2xl flex items-center justify-center border-2 ${
            user.role === 'admin' || user.email === 'shopscristal8@gmail.com'
              ? 'bg-purple-900 text-amber-400 border-amber-400 shadow-md'
              : 'bg-amber-100 text-amber-900 border-amber-300'
          }`}>
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-black text-gray-900">{user.name}</h1>
              {(user.role === 'admin' || user.email === 'shopscristal8@gmail.com') ? (
                <span className="bg-purple-700 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <ShieldCheck className="w-3 h-3 text-[#ffd814]" />
                  Administrador Principal
                </span>
              ) : user.primeMember ? (
                <span className="bg-amber-500 text-gray-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  Cliente Preferencial
                </span>
              ) : null}
            </div>
            <p className="text-xs text-gray-500">{user.email} • {user.phone}</p>
            <p className="text-xs text-emerald-700 font-semibold mt-0.5">
              ✓ Cuenta protegida con verificación de seguridad shopsespress
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {isAdminUser && (
            <button
              onClick={() => setActiveTab('admin')}
              className="bg-[#232f3e] hover:bg-[#131921] text-amber-400 font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5 border border-amber-400/40 shadow-xs cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Panel de Administración</span>
            </button>
          )}
          <button
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
          >
            {isEditingProfile ? 'Cancelar' : 'Editar Perfil'}
          </button>
        </div>
      </div>

      {isEditingProfile && (
        <form onSubmit={handleSaveProfile} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-gray-900">Editar Datos Personales</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Nombre Completo:</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 font-medium"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Teléfono:</label>
              <input
                type="text"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 font-medium"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#ffd814] text-gray-950 font-bold px-5 py-2 rounded-xl text-xs shadow-xs"
          >
            Guardar Cambios
          </button>
        </form>
      )}

      {/* Customer QR Identification Pass */}
      <div className="bg-gradient-to-r from-gray-900 via-[#1c1d2e] to-[#232f3e] rounded-2xl p-5 sm:p-6 text-white shadow-md border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-[#ffd814]/15 border border-[#ffd814]/40 px-3 py-1 rounded-full text-xs font-black text-[#ffd814]">
            <QrCode className="w-3.5 h-3.5" />
            <span>Código QR de Identificación del Cliente</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Pase Digital de Cliente shopsespress
          </h2>
          <p className="text-xs text-gray-300 max-w-xl leading-relaxed">
            Muestra este código QR en cualquiera de nuestras sucursales o casilleros para que el administrador identifique tus pedidos, retire paquetes de inmediato o consulte tu catálogo de productos asociados.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs">
            <span className="bg-white/10 px-2.5 py-1 rounded-lg font-mono text-gray-200 text-[11px] border border-white/10">
              ID: {user.id || 'user-carlos-01'}
            </span>
            <span className="bg-white/10 px-2.5 py-1 rounded-lg font-mono text-amber-300 text-[11px] border border-white/10">
              Pass: PASS-{user.phone?.slice(-4) || '5678'}
            </span>
          </div>
        </div>

        {/* QR Code Presentation Box */}
        <div className="bg-white p-3 rounded-2xl shadow-xl text-center shrink-0 border-2 border-amber-400">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=CUSTOMER:${user.id || 'user-carlos-01'}:${encodeURIComponent(user.email)}:${encodeURIComponent(user.name)}`}
            alt="Código QR del Cliente"
            className="w-36 h-36 mx-auto object-contain"
          />
          <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-center gap-2">
            <button
              onClick={() => {
                navigator.clipboard?.writeText(`CUSTOMER:${user.id || 'user-carlos-01'}:${user.email}`);
                showToast('Código de cliente copiado al portapapeles', 'info');
              }}
              className="text-[11px] font-bold text-gray-700 hover:text-gray-950 flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>Copiar</span>
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => {
                window.print();
                showToast('Generando credencial para impresión...', 'info');
              }}
              className="text-[11px] font-bold text-[#007185] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3 h-3" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>
      </div>

      {/* Account Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Default Store Pickup Location */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
              <Store className="w-5 h-5 text-[#f3a847]" />
              <span>Sucursal Preferida de Retiro</span>
            </h3>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
              Locker Activo
            </span>
          </div>

          <p className="text-xs text-gray-600">
            Esta tienda se seleccionará automáticamente para tus compras con recogida rápida sin costo de envío.
          </p>

          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2 text-xs">
            <p className="font-bold text-sm text-gray-900">{selectedStore.name}</p>
            <p className="text-gray-700">{selectedStore.address}</p>
            <p className="text-gray-500">🕒 {selectedStore.hours}</p>
            <p className="text-emerald-700 font-semibold">
              ✓ {selectedStore.pickupCounter} ({selectedStore.lockerName || 'Casillero Digital'})
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 block">Cambiar sucursal predeterminada:</label>
            <select
              value={selectedStore.id}
              onChange={(e) => {
                const s = stores.find((st) => st.id === e.target.value);
                if (s) {
                  setSelectedStore(s);
                  showToast(`Sucursal predeterminada actualizada a: ${s.name}`, 'success');
                }
              }}
              className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f3a847]"
            >
              {stores.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.zone})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Saved Delivery Addresses */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>Tus Direcciones Guardadas</span>
            </h3>
            <button
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="text-xs text-[#007185] hover:underline font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar</span>
            </button>
          </div>

          {showAddAddress && (
            <form onSubmit={handleAddAddress} className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2 text-xs">
              <input
                type="text"
                placeholder="Calle y número exterior/interior"
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-1.5 bg-white"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Ciudad / Alcaldía"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-1.5 bg-white"
                  required
                />
                <input
                  type="text"
                  placeholder="Código Postal"
                  value={newZip}
                  onChange={(e) => setNewZip(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-1.5 bg-white"
                />
              </div>
              <button
                type="submit"
                className="bg-[#ffd814] text-gray-950 font-bold px-3 py-1.5 rounded-lg text-xs"
              >
                Guardar Dirección
              </button>
            </form>
          )}

          <div className="space-y-2.5">
            {user.addresses.map((addr) => (
              <div key={addr.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">{addr.label}</span>
                  {addr.isDefault && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                      Principal
                    </span>
                  )}
                </div>
                <p className="text-gray-700">{addr.street}</p>
                <p className="text-gray-500">{addr.city}, CP {addr.zipCode}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
