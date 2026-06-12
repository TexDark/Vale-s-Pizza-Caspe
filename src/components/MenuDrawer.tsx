import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Compass, Flame, ShoppingBag, Bike, Info } from 'lucide-react';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  hasActiveOrder: boolean;
  onTriggerDemoOrder?: () => void;
}

export default function MenuDrawer({
  isOpen,
  onClose,
  onNavigate,
  hasActiveOrder,
  onTriggerDemoOrder
}: MenuDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950 z-50 backdrop-blur-xs"
          />

          {/* Left slide-in menu panel drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 bottom-0 left-0 w-full max-w-xs sm:max-w-sm bg-white shadow-2xl z-50 border-r border-zinc-200 flex flex-col justify-between"
          >
            {/* Header branding */}
            <div className="p-6 border-b border-zinc-150 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-6 h-6 select-none shrink-0">
                  <div className="absolute top-0 left-0 w-4.5 h-4.5 bg-[#CD212A] rounded-xs -rotate-6 border border-white shadow-xs flex items-center justify-center font-bold text-white text-[7px]">
                    🍕
                  </div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#008C45] rounded-xs rotate-6 border border-white shadow-xs flex items-center justify-center font-bold text-white text-[5px]">
                    🇮🇹
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-display font-extrabold tracking-tight text-zinc-900 leading-none">
                    VALE'S <span className="text-[#CD212A]">PIZZA</span>
                  </h3>
                  <span className="text-[8px] text-zinc-400 font-mono font-bold tracking-widest block mt-0.5 uppercase">
                    100% ARTESANA
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1 text-zinc-400 hover:text-zinc-900 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu options body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Direct links list */}
              <div className="space-y-1">
                <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3 px-3">
                  Navegación
                </p>
                
                <button
                  onClick={() => {
                    onNavigate('favorites-section');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-3 rounded-md hover:bg-zinc-50 font-display font-medium text-zinc-800 hover:text-[#CD212A] transition-all text-sm flex items-center gap-3 cursor-pointer group"
                >
                  <span className="text-zinc-400 group-hover:text-[#CD212A] shrink-0 font-mono text-xs">01.</span>
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-zinc-400 group-hover:text-[#CD212A]" />
                    <span>Nuestra Carta</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onNavigate('promos-section');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-3 rounded-md hover:bg-zinc-50 font-display font-medium text-zinc-800 hover:text-[#CD212A] transition-all text-sm flex items-center gap-3 cursor-pointer group"
                >
                  <span className="text-zinc-400 group-hover:text-[#CD212A] shrink-0 font-mono text-xs">02.</span>
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-zinc-400 group-hover:text-[#CD212A]" />
                    <span>Promociones Online</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onNavigate('location-section');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-3 rounded-md hover:bg-zinc-50 font-display font-medium text-zinc-800 hover:text-[#CD212A] transition-all text-sm flex items-center gap-3 cursor-pointer group"
                >
                  <span className="text-zinc-400 group-hover:text-[#CD212A] shrink-0 font-mono text-xs">03.</span>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-zinc-400 group-hover:text-[#CD212A]" />
                    <span>Donde Encontrarnos</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onNavigate(hasActiveOrder ? 'delivery-section' : 'active-order-trigger');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-3 rounded-md hover:bg-zinc-50 font-display font-medium text-zinc-800 hover:text-[#CD212A] transition-all text-sm flex items-center gap-3 cursor-pointer group"
                >
                  <span className="text-zinc-400 group-hover:text-[#CD212A] shrink-0 font-mono text-xs">04.</span>
                  <div className="flex items-center gap-2">
                    <Bike className="w-4 h-4 text-zinc-400 group-hover:text-[#CD212A]" />
                    <span>Rastrea tu Pizza</span>
                  </div>
                </button>
              </div>

              {/* Sourdough Artisanal Manifesto Storytelling widget */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#008C45]">
                  <Info className="w-4 h-4 shrink-0" />
                  <p className="text-[10px] uppercase font-bold font-mono tracking-wider">El Sello Vale's Pizza</p>
                </div>
                <h4 className="text-xs font-bold text-zinc-900 leading-tight">
                  Fermentación de 48h & Harinas 100% de Italia 🇮🇹
                </h4>
                <p className="text-[11px] text-zinc-500 leading-relaxed font-normal">
                  Respetamos con pasión los tiempos de la naturaleza. Nuestra masa de <strong>Masa Madre</strong> fermenta lentamente para garantizar ligereza, digestibilidad extrema y unos alvéolos espectaculares en el borde.
                </p>
                <div className="pt-1 flex flex-wrap gap-1">
                  <span className="bg-emerald-50 text-emerald-800 text-[8px] font-mono font-bold tracking-wide uppercase px-2 py-0.5 rounded-sm border border-emerald-200">
                    48h Fermentado
                  </span>
                  <span className="bg-red-50 text-[#CD212A] text-[8px] font-mono font-bold tracking-wide uppercase px-2 py-0.5 rounded-sm border border-red-200">
                    Tomates San Marzano
                  </span>
                </div>
              </div>

              {/* Conditionally reveal instant simulator activator if they do not have active deliveries! */}
              {!hasActiveOrder && onTriggerDemoOrder && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2 text-center md:text-left">
                  <p className="text-[9px] text-amber-800 font-mono font-bold uppercase tracking-widest">
                    ⚡ ¿Sin Pedido Activo?
                  </p>
                  <p className="text-[11px] text-amber-700 leading-relaxed font-normal">
                    Inicia un reparto interactivo de demostración de Vale's Pizza en un solo click para seguir al rider motorizado en tiempo real.
                  </p>
                  <button
                    onClick={() => {
                      onTriggerDemoOrder();
                      onClose();
                    }}
                    className="w-full mt-1.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold uppercase text-[9px] tracking-widest rounded-sm transition-colors cursor-pointer"
                  >
                    🚀 Probar Simulador En Vivo
                  </button>
                </div>
              )}

            </div>

            {/* Footer with hours */}
            <div className="p-6 border-t border-zinc-150 bg-zinc-50 text-[10px] text-zinc-400 space-y-2">
              <p className="font-mono uppercase font-bold tracking-wider text-zinc-500">Horarios de Cocina</p>
              <div className="flex justify-between font-mono">
                <span>Lun - Jue:</span>
                <span className="text-zinc-700 font-bold">19:30 - 23:30</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Vie - Dom:</span>
                <span className="text-zinc-700 font-bold">13:00 - 24:00</span>
              </div>
              <p className="text-[9px] text-zinc-400 pt-2 border-t border-zinc-200 font-normal">
                Harina de molienda de piedra, Mozzarella de Búfala y amor por la cocina lenta.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
