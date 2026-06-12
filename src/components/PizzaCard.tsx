import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Check, Plus, ShoppingBag } from 'lucide-react';
import { Pizza, PizzaSize, PizzaCrust, CartItem } from '../types';

interface PizzaCardProps {
  key?: string;
  pizza: Pizza;
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  onShowSuccessAlert: () => void;
}

const EXTRA_INGREDIENTS = [
  { id: 'Queso Extra', name: 'más queso', emoji: '🧀', price: 1.50 },
  { id: 'Jamón', name: 'más jamón', emoji: '🍖', price: 1.50 },
  { id: 'Olivas', name: 'más olivas', emoji: '🫒', price: 1.00 },
  { id: 'Bacon', name: 'más bacon', emoji: '🥓', price: 1.50 }
];

export default function PizzaCard({ pizza, onAddToCart, onShowSuccessAlert }: PizzaCardProps) {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('Mediana');
  const [selectedCrust, setSelectedCrust] = useState<PizzaCrust>('Clásica');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [isCustomizing, setIsCustomizing] = useState(false);

  // Calculate dynamic current price
  const calculatePrice = () => {
    let price = pizza.basePrice;
    
    // Size premiums
    if (selectedSize === 'Mediana') {
      price += 3.00;
    } else if (selectedSize === 'Familiar') {
      price += 5.00;
    }

    // Crust premiums
    if (selectedCrust === 'Clásica') {
      price += 1.00;
    } else if (selectedCrust === 'Con Queso') {
      price += 2.50;
    }

    // Extras premiums
    selectedExtras.forEach(extraId => {
      const extra = EXTRA_INGREDIENTS.find(e => e.id === extraId);
      if (extra) {
        price += extra.price;
      }
    });

    return price;
  };

  const handleToggleExtra = (extraId: string) => {
    setSelectedExtras(prev => 
      prev.includes(extraId) 
        ? prev.filter(id => id !== extraId) 
        : [...prev, extraId]
    );
  };

  const handleAdd = () => {
    const itemPrice = calculatePrice();
    onAddToCart({
      pizza,
      size: selectedSize,
      crust: selectedCrust,
      addedIngredients: selectedExtras,
      price: itemPrice,
      quantity: 1
    });
    
    // Reset individual customisation back to default for next purchase (optional, keeps UI neat)
    // We can also trigger a success callback
    onShowSuccessAlert();
  };

  const currentPrice = calculatePrice();

  return (
    <div id={`pizza-card-${pizza.id}`} className="group bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 transition-all duration-300 flex flex-col justify-between h-full">
      {/* Visual Product Thumbnail Header */}
      <div className="relative h-52 overflow-hidden bg-zinc-50 shrink-0">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
          referrerPolicy="no-referrer"
        />
        
        {/* Rating Stamp Overlay */}
        <div className="absolute top-4 left-4 bg-white/95 border border-zinc-150 rounded px-2 py-0.5 text-[10px] font-bold text-zinc-850 flex items-center gap-1 shadow-xs font-mono">
          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
          <span>{pizza.rating.toFixed(1)}</span>
        </div>

        {/* Special Tag overlays */}
        {pizza.tags && pizza.tags.length > 0 && (
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
            {pizza.tags.map((tag) => (
              <span key={tag} className="bg-zinc-900 text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm shadow-xs">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main text details content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-display font-semibold text-zinc-900 tracking-tight leading-snug">
              {pizza.name}
            </h3>
            <span className="text-zinc-900 font-bold font-mono text-base whitespace-nowrap">
              {currentPrice.toFixed(2)}€
            </span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed font-normal">
            {pizza.description}
          </p>
        </div>

        {/* Customization controls drawer inside the card */}
        <div className="mt-4 pt-4 border-t border-zinc-100 space-y-4">
          
          <button
            onClick={() => setIsCustomizing(!isCustomizing)}
            className="w-full py-1.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-sm text-[9px] font-mono font-bold uppercase tracking-wider text-zinc-650 flex items-center justify-center gap-1.5 transition-colors cursor-pointer select-none"
          >
            <span>{isCustomizing ? '✕ Cerrar Opciones' : '⚙️ Personalizar Tamaño / Extras'}</span>
          </button>

          <AnimatePresence initial={false}>
            {isCustomizing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden space-y-3.5"
              >
                {/* 1. Size control */}
                <div className="space-y-1.5">
                  <p className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-450">1. Tamaño</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['Individual', 'Mediana', 'Familiar'] as PizzaSize[]).map((size) => {
                      const label = size === 'Individual' ? 'Ind. (+0€)' : size === 'Mediana' ? 'Med. (+3€)' : 'Fam. (+5€)';
                      const isActive = selectedSize === size;
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-1.5 px-1 border rounded-sm text-[10px] font-bold transition-all text-center cursor-pointer select-none ${
                            isActive
                              ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                              : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Crust control */}
                <div className="space-y-1.5">
                  <p className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-450">2. Masa</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['Fina', 'Clásica', 'Con Queso'] as PizzaCrust[]).map((crust) => {
                      const label = crust === 'Fina' ? 'Fina' : crust === 'Clásica' ? 'Clásica (+1€)' : 'Queso (+2.5€)';
                      const isActive = selectedCrust === crust;
                      return (
                        <button
                          key={crust}
                          onClick={() => setSelectedCrust(crust)}
                          className={`py-1.5 px-1 border rounded-sm text-[10px] font-bold transition-all text-center cursor-pointer select-none ${
                            isActive
                              ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                              : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Extra Ingredients */}
                <div className="space-y-1.5">
                  <p className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-450">3. Añadir Extras</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {EXTRA_INGREDIENTS.map((extra) => {
                      const isAdded = selectedExtras.includes(extra.id);
                      return (
                        <button
                          key={extra.id}
                          onClick={() => handleToggleExtra(extra.id)}
                          className={`py-1.5 px-2 border rounded-sm text-[10px] font-bold flex items-center justify-between transition-all cursor-pointer select-none ${
                            isAdded
                              ? 'border-emerald-600 bg-emerald-50/50 text-emerald-800'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50'
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            <span>{extra.emoji}</span>
                            <span>{extra.name}</span>
                          </span>
                          <span className="text-[9px] font-mono text-zinc-450">
                            {isAdded ? '✓' : `+${extra.price.toFixed(2)}€`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Checkout direct CTA button */}
          <button
            onClick={handleAdd}
            className="w-full py-2.5 bg-[#CD212A] hover:bg-[#b01c24] text-white rounded-sm text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-98"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Añadir al pedido</span>
          </button>
        </div>
      </div>
    </div>
  );
}
