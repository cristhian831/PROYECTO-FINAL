import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Truck, Store, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setSelectedCategory, setActiveTab, setIsStoreModalOpen } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#232f3e] text-white mt-16">
      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] text-gray-200 py-3 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5"
      >
        <ArrowUp className="w-4 h-4" />
        <span>Volver arriba</span>
      </button>

      {/* Main Footer Links */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        
        <div className="space-y-2.5">
          <h4 className="font-bold text-sm text-white mb-3">Conócenos</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:underline">Trabajar en shopsespress</a></li>
            <li><a href="#" className="hover:underline">Información corporativa</a></li>
            <li><a href="#" className="hover:underline">Departamento de Prensa</a></li>
            <li><a href="#" className="hover:underline">Sostenibilidad y Envíos Verdes</a></li>
            <li><a href="#" className="hover:underline">shopsespress Tech</a></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="font-bold text-sm text-white mb-3">Gana Dinero con Nosotros</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:underline">Vender productos en shopsespress</a></li>
            <li><a href="#" className="hover:underline">Vender en shopsespress Business</a></li>
            <li><a href="#" className="hover:underline">Programa de Afiliados</a></li>
            <li><a href="#" className="hover:underline">Anuncia tus Productos</a></li>
            <li><a href="#" className="hover:underline">Conviértete en Punto de Retiro shopsespress</a></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="font-bold text-sm text-white mb-3">Métodos de Pago</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:underline">Tarjetas de Crédito y Débito</a></li>
            <li><a href="#" className="hover:underline">Pago en Efectivo en Tienda / OXXO</a></li>
            <li><a href="#" className="hover:underline">Tarjetas de Regalo shopsespress</a></li>
            <li><a href="#" className="hover:underline">Meses sin Intereses</a></li>
            <li><a href="#" className="hover:underline">shopsPay Billetera Digital</a></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="font-bold text-sm text-white mb-3">Podemos Ayudarte</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <button 
                onClick={() => setActiveTab('tracking')} 
                className="hover:underline text-[#f3a847] font-bold flex items-center gap-1"
              >
                <Truck className="w-3.5 h-3.5" />
                Rastrear mi paquete a la tienda
              </button>
            </li>
            <li>
              <button 
                onClick={() => setIsStoreModalOpen(true)} 
                className="hover:underline text-gray-300"
              >
                Localizador de Sucursales y Lockers
              </button>
            </li>
            <li><a href="#" className="hover:underline">Tarifas y Políticas de Envío</a></li>
            <li><a href="#" className="hover:underline">Devoluciones y Reemplazos</a></li>
            <li><a href="#" className="hover:underline">Atención al Cliente 24/7</a></li>
          </ul>
        </div>

      </div>

      {/* Sub Footer with Logo and Copyright */}
      <div className="border-t border-gray-700/60 bg-[#131921] py-8 text-center text-xs text-gray-400 space-y-4">
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-baseline">
            <span className="font-black text-xl text-white">shops</span>
            <span className="font-extrabold text-xl text-[#f3a847]">espress</span>
            <span className="text-[10px] text-gray-400 ml-1">.com</span>
          </div>
          <span className="text-gray-600">|</span>
          <span className="text-gray-300">🇲🇽 México (Español)</span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-300">$ MXN / USD</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-[11px] text-gray-400 max-w-2xl mx-auto px-4">
          <a href="#" className="hover:underline">Condiciones de Uso</a>
          <a href="#" className="hover:underline">Aviso de Privacidad</a>
          <a href="#" className="hover:underline">Anuncios Basados en Intereses</a>
          <a href="#" className="hover:underline">Garantía de Entrega A-to-Z</a>
        </div>

        <p className="text-[11px] text-gray-500">
          © 2026, shopsespress.com, Inc. o sus afiliados. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
