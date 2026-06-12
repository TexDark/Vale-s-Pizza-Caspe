import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, MapPin, Phone, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, amount: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (address: string, phone: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number | null>(null); // discount percentage
  const [discountError, setDiscountError] = useState('');
  const [showFormErrors, setShowFormErrors] = useState(false);

  // Totals calculations
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 15 ? 0 : 1.95;

  const total = parseFloat(
    (
      (subtotal * (1 - (appliedDiscount || 0) / 100)) + 
      (subtotal > 0 ? deliveryFee : 0)
    ).toFixed(2)
  );

  const applyCoupon = () => {
    setDiscountError('');
    const code = discountCode.trim().toUpperCase();
    if (code === 'GRATIS15' && subtotal > 15) {
      setAppliedDiscount(10); // 10% off + free delivery (already handled by subtotal > 15)
    } else if (code === '2X1' || code === 'MARTES') {
      setAppliedDiscount(15); // 15% discount
    } else {
      setDiscountError('Cupón inválido o pedido mínimo no alcanzado.');
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim() || items.length === 0) {
      setShowFormErrors(true);
      return;
    }
    onCheckout(address, phone);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900 z-50 backdrop-blur-xs"
          />

          {/* Sliding Side panel drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-xl z-55 flex flex-col pointer-events-auto border-l border-zinc-200"
          >
            {/* Header */}
            <div className="p-5 border-b border-zinc-200 flex items-center justify-between bg-[#fafafa]">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-[#CD212A] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD212A]"></span>
                </span>
                <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-widest font-mono">Tu Compra</h3>
                <span className="bg-zinc-900 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-sm">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-zinc-100 rounded text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 pointer-events-none" />
              </button>
            </div>

            {/* Scrollable items block */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                  <span className="text-4xl">🍕</span>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-xs uppercase tracking-wider font-mono">Tu carrito está vacío</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 max-w-[200px] mx-auto">
                      Añade tus pizzas favoritas o crea una a tu gusto para comenzar.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Explorar Menú
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 bg-zinc-50 border border-zinc-200 rounded-sm hover:border-zinc-300 transition-colors"
                    >
                      <img
                        src={item.pizza.image}
                        alt={item.pizza.name}
                        className="w-14 h-14 rounded-sm object-cover border border-zinc-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between">
                            <h4 className="font-bold text-zinc-900 text-xs uppercase tracking-wide leading-tight pr-1 font-display">
                              {item.pizza.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-zinc-400 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 pointer-events-none" />
                            </button>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5 font-mono">
                            {item.crust} • {item.size}
                          </p>
                          {item.addedIngredients && item.addedIngredients.length > 0 && (
                            <p className="text-[9px] text-emerald-600 font-bold font-mono mt-1">
                              + {item.addedIngredients.map(ing => ing === 'Queso Extra' ? 'Más Queso' : ing === 'Jamón' ? 'Más Jamón' : ing === 'Olivas' ? 'Más Oliva' : `Más ${ing}`).join(', ')}
                            </p>
                          )}
                        </div>

                        {/* Quantity controls and price tag */}
                        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-zinc-150">
                          <div className="flex items-center gap-1.5 bg-white border border-zinc-250 rounded-sm p-0.5">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) onUpdateQuantity(item.id, -1);
                                else onRemoveItem(item.id);
                              }}
                              className="p-1 hover:bg-zinc-100 rounded text-zinc-500 cursor-pointer"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="text-[10px] font-bold font-mono px-1.5 text-zinc-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 hover:bg-zinc-100 rounded text-zinc-500 cursor-pointer"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-bold text-zinc-900">
                            {(item.price * item.quantity).toFixed(2)}€
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupon code widget */}
              {items.length > 0 && (
                <div className="border border-zinc-200 rounded-sm p-3.5 bg-white mt-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">
                    <Tag className="w-3 h-3 text-[#008C45]" />
                    <span>¿Tienes un cupón?</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ej: GRATIS15, MARTES"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-[#fafafa] border border-zinc-200 rounded-sm text-xs font-mono focus:outline-none focus:border-zinc-500 outline-none"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                    >
                      Aplicar
                    </button>
                  </div>
                  {appliedDiscount && (
                    <p className="text-[9px] text-[#008C45] font-semibold uppercase tracking-wider">
                      ✓ Descuento de {appliedDiscount}% aplicado
                    </p>
                  )}
                  {discountError && (
                    <p className="text-[9px] text-[#CD212A] font-semibold uppercase tracking-wider">
                      {discountError}
                    </p>
                  )}
                  <div className="text-[10px] text-zinc-400 leading-normal">
                    💡 Pista: Prueba <strong className="text-zinc-650 font-bold font-mono">GRATIS15</strong> si compras más de 15€ o <strong className="text-zinc-650 font-bold font-mono">MARTES</strong>.
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Checkout details & Delivery forms */}
            {items.length > 0 && (
              <div className="p-5 border-t border-zinc-200 bg-[#fafafa] space-y-4">
                
                {/* Delivery details form */}
                <form onSubmit={handleConfirmOrder} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1 font-mono flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Dirección de Entrega *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Calle, número, piso, puerta..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full px-3 py-2 bg-white border rounded-sm text-xs outline-none ${
                        showFormErrors && !address.trim() ? 'border-red-500' : 'border-zinc-200 focus:border-zinc-600'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1 font-mono flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Teléfono de Contacto *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: +34 600 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full px-3 py-2 bg-white border rounded-sm text-xs outline-none ${
                        showFormErrors && !phone.trim() ? 'border-red-500' : 'border-zinc-200 focus:border-zinc-600'
                      }`}
                    />
                  </div>
                </form>

                {/* Receipt Sum bills */}
                <div className="space-y-2 border-t border-zinc-200 pt-3">
                  <div className="flex justify-between text-xs text-zinc-400 font-mono">
                    <span>Subtotal:</span>
                    <span>{subtotal.toFixed(2)}€</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-xs text-[#008C45] font-mono">
                      <span>Descuento ({appliedDiscount}%):</span>
                      <span>-{((subtotal * appliedDiscount) / 100).toFixed(2)}€</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-zinc-400 font-mono">
                    <span className="flex items-center gap-1">
                      Gastos de Envío:
                      {subtotal > 15 && <span className="text-[8px] bg-emerald-50 text-emerald-700 px-1 rounded-sm font-bold uppercase font-mono tracking-wider">Gratis</span>}
                    </span>
                    <span>{deliveryFee === 0 ? '0.00€' : `${deliveryFee.toFixed(2)}€`}</span>
                  </div>
                  
                  <div className="flex justify-between items-end pt-2 border-t border-zinc-200">
                    <span className="text-xs font-bold text-zinc-800 uppercase tracking-wider">Total a Pagar:</span>
                    <span className="text-xl font-bold text-[#CD212A] font-mono leading-none">
                      {total.toFixed(2)}€
                    </span>
                  </div>
                </div>

                {/* Secure Badge */}
                <div className="flex items-center gap-1.5 justify-center text-[10px] text-zinc-400 font-mono uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#008C45]" />
                  <span>Pago Seguro SSL</span>
                </div>

                {/* Loud convertion giant CTA */}
                <button
                  onClick={handleConfirmOrder}
                  className="w-full py-3 bg-[#CD212A] hover:bg-[#b01c24] text-white rounded-sm text-xs font-bold uppercase tracking-widest shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Confirmar y Hornear</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
