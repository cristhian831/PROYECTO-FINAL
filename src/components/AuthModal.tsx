import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Lock, Mail, User, Phone, Store, ArrowRight, ShieldCheck, Sparkles, Eye, EyeOff, UserPlus, LogIn, ShieldAlert } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    login,
    register,
    stores,
    selectedStore,
  } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [preferredStoreId, setPreferredStoreId] = useState(selectedStore.id);
  const [agreeTerms, setAgreeTerms] = useState(true);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authModalMode === 'register') {
      if (!name || !email) return;
      register(name, email, phone, preferredStoreId);
    } else {
      if (!email) return;
      login(email, password, name || email.split('@')[0]);
    }
  };

  const handleDemoLogin = (type: 'carlos' | 'sofia' | 'admin') => {
    if (type === 'admin') {
      setEmail('shopscristal8@gmail.com');
      setPassword('Morales70');
      login('shopscristal8@gmail.com', 'Morales70', 'Administración shopsespress');
    } else if (type === 'carlos') {
      login('carlos.mendoza@shopsespress.com', '123456', 'Carlos Mendoza');
    } else {
      login('sofia.valenzuela@shopsespress.com', '123456', 'Sofía Valenzuela');
    }
  };

  const isAdminEmail = email.trim().toLowerCase() === 'shopscristal8@gmail.com';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white text-gray-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col relative animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header with Logo */}
        <div className="bg-[#131921] text-white p-4 sm:p-5 text-center relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-3.5 right-3.5 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-baseline">
              <span className="font-black text-2xl text-white">shops</span>
              <span className="font-black text-2xl text-[#f3a847]">espress</span>
              <span className="text-[10px] ml-1 text-gray-400 font-medium">.com</span>
            </div>
            <span className="text-xs text-gray-300 mt-0.5">Acceso seguro a tu cuenta de compras y gestión</span>
          </div>
        </div>

        {/* Tab Switcher: Iniciar Sesión vs Registrarse */}
        <div className="flex border-b border-gray-200 bg-gray-50 text-xs sm:text-sm font-bold">
          <button
            id="auth-tab-login"
            type="button"
            onClick={() => setAuthModalMode('login')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-all ${
              authModalMode === 'login'
                ? 'border-[#e77600] text-gray-900 bg-white shadow-xs'
                : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-100/70'
            }`}
          >
            <LogIn className="w-4 h-4 text-[#e77600]" />
            <span>Iniciar Sesión</span>
          </button>
          <button
            id="auth-tab-register"
            type="button"
            onClick={() => setAuthModalMode('register')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-all ${
              authModalMode === 'register'
                ? 'border-[#e77600] text-gray-900 bg-white shadow-xs'
                : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-100/70'
            }`}
          >
            <UserPlus className="w-4 h-4 text-[#e77600]" />
            <span>Crear Cuenta</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="text-center">
            <h2 className="text-lg sm:text-xl font-black text-gray-900">
              {authModalMode === 'register' ? 'Registro de Nuevo Usuario' : 'Identifícate en tu Cuenta'}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {authModalMode === 'register'
                ? 'Regístrate para comprar, guardar tus sucursales y rastrear tus paquetes en tiempo real.'
                : 'Accede a tus compras, listas de deseos o al panel de administración.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {authModalMode === 'register' && (
              <div>
                <label className="block text-gray-700 font-bold mb-1">Nombre Completo:</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="register-input-name"
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza Ruiz"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-gray-700 font-bold">Correo Electrónico:</label>
                {isAdminEmail && (
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Cuenta Administrador
                  </span>
                )}
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-input-email"
                  type="email"
                  required
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2 border rounded-lg text-xs font-medium focus:ring-2 focus:ring-[#f3a847] focus:outline-none ${
                    isAdminEmail ? 'border-purple-400 bg-purple-50/40 text-purple-950 font-bold' : 'border-gray-300'
                  }`}
                />
              </div>
            </div>

            {authModalMode === 'register' && (
              <div>
                <label className="block text-gray-700 font-bold mb-1">Teléfono Móvil (para avisos de retiro y WhatsApp):</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="register-input-phone"
                    type="tel"
                    placeholder="+52 55 1234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-gray-700 font-bold mb-1">
                Contraseña:
                {isAdminEmail && <span className="text-gray-400 font-normal ml-1">(Contraseña de administrador requerida)</span>}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-input-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder={isAdminEmail ? 'Ingresa la contraseña de admin' : 'Al menos 6 caracteres'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authModalMode === 'register' && (
              <div>
                <label className="block text-gray-700 font-bold mb-1">Sucursal Preferida para Retiro en Tienda:</label>
                <div className="relative">
                  <Store className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="register-select-store"
                    value={preferredStoreId}
                    onChange={(e) => setPreferredStoreId(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs font-medium bg-white focus:ring-2 focus:ring-[#f3a847] focus:outline-none"
                  >
                    {stores.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.zone})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {authModalMode === 'register' && (
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 text-[#e77600] focus:ring-[#e77600] rounded"
                />
                <span className="text-[11px] text-gray-600">
                  Acepto las Condiciones de Uso y el Aviso de Privacidad de shopsespress.
                </span>
              </label>
            )}

            <button
              id="auth-submit-btn"
              type="submit"
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f2b800] text-gray-950 font-black py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
            >
              <span>
                {authModalMode === 'register' 
                  ? 'Crear mi Cuenta de Usuario' 
                  : isAdminEmail 
                  ? 'Iniciar Sesión como Administrador' 
                  : 'Iniciar Sesión'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Bottom Switcher */}
          <div className="text-center pt-2 border-t border-gray-100 text-xs">
            {authModalMode === 'register' ? (
              <p className="text-gray-600">
                ¿Ya tienes una cuenta registrada?{' '}
                <button
                  type="button"
                  id="switch-to-login-btn"
                  onClick={() => setAuthModalMode('login')}
                  className="text-[#007185] hover:underline font-bold cursor-pointer"
                >
                  Inicia sesión aquí.
                </button>
              </p>
            ) : (
              <p className="text-gray-600">
                ¿No tienes una cuenta aún?{' '}
                <button
                  type="button"
                  id="switch-to-register-btn"
                  onClick={() => setAuthModalMode('register')}
                  className="text-[#007185] hover:underline font-bold cursor-pointer"
                >
                  Regístrate gratis aquí.
                </button>
              </p>
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tus datos y credenciales están protegidos con cifrado SSL de 256 bits.</span>
          </div>

        </div>

      </div>
    </div>
  );
};

