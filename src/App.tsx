import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pizza, CartItem, OrderState } from './types';
import { POPULAR_PIZZAS, PROMO_OFFERS, SOCIAL_REVIEWS, FAQ_ITEMS } from './data';
import PizzaCard from './components/PizzaCard';
import CartDrawer from './components/CartDrawer';
import MenuDrawer from './components/MenuDrawer';
import OrderTracker from './components/OrderTracker';
import FAQSection from './components/FAQSection';
import ReviewsSection from './components/ReviewsSection';
import AlertBanner from './components/AlertBanner';
import { ShoppingCart, Phone, Star, ShieldCheck, Flame, Bike, Sparkles, Navigation, Clock, Heart, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dominos_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<OrderState | null>(() => {
    const saved = localStorage.getItem('dominos_active_order');
    return saved ? JSON.parse(saved) : null;
  });
  
  // Save cart state
  useEffect(() => {
    localStorage.setItem('dominos_cart', JSON.stringify(cart));
  }, [cart]);

  // Save active order state
  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('dominos_active_order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('dominos_active_order');
    }
  }, [activeOrder]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (item: Omit<CartItem, 'id'>) => {
    // Generate a unique compound ID
    const compoundId = `${item.pizza.id}-${item.size}-${item.crust}-${(item.addedIngredients || []).sort().join(',')}`;
    
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((i) => i.id === compoundId);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prevCart, { ...item, id: compoundId }];
    });
  };

  const handleUpdateCartQuantity = (id: string, amount: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + amount;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleCheckout = (address: string, phone: string) => {
    const newOrder: OrderState = {
      items: cart,
      status: 'recibido',
      estimatedMinutes: 25,
      progress: 0,
      address,
      phone,
      timestamp: new Date().toISOString()
    };
    
    setActiveOrder(newOrder);
    setCart([]); // Reset Cart
    setIsCartOpen(false);
    
    // Smooth scroll up immediately to see order delivery tracker
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  // Pre-configured action: Clicking an offer card directly configures and adds a deal to the cart
  const handleApplyPromoOffer = (promoId: string) => {
    if (promoId === 'promo-2x1') {
      // 2 Pepperoni Pizzas Deal
      const pepperoni = POPULAR_PIZZAS.find((p) => p.id === 'pepperoni') || POPULAR_PIZZAS[0];
      handleAddToCart({
        pizza: {
          ...pepperoni,
          name: '2x1 Pepperoni Clásica (Promo)',
          description: 'Pack de dos pizzas Pepperoni medianas con nuestro descuento de martes aplicado.'
        },
        size: 'Mediana',
        crust: 'Clásica',
        addedIngredients: [],
        price: 11.95, // Single price for both config
        quantity: 1
      });
    } else if (promoId === 'promo-combo') {
      // BBQ Familiar deal + drink included
      const barbacoa = POPULAR_PIZZAS.find((p) => p.id === 'barbacoa') || POPULAR_PIZZAS[3];
      handleAddToCart({
        pizza: {
          ...barbacoa,
          name: 'Combo Familiar + Bebida (Promo)',
          description: 'Pizza Familiar Barbacoa + Coca-Cola de 1.5L + Entrante de Pan de ajo incluido.'
        },
        size: 'Familiar',
        crust: 'Clásica',
        addedIngredients: [],
        price: 17.90,
        quantity: 1
      });
    } else {
      // Free shipping discount or coupon guidance alert
      alert("¡Ahórrate los gastos de envío añadiendo código de descuento 'GRATIS15' al final de tu compra en el carrito! 🚀");
      setIsCartOpen(true);
      return;
    }

    // Open cart drawer immediately to show items added and guide towards checkout conversion!
    setIsCartOpen(true);
  };

  const handleTriggerDemoOrder = () => {
    const demoItems: CartItem[] = [
      {
        id: 'demo-p1',
        pizza: POPULAR_PIZZAS[0] || { id: 'margarita', name: 'Margarita Tradicional', description: 'Masa madre de 48h con mozzarella', basePrice: 8.50, rating: 4.9, ingredients: [], image: '' },
        size: 'Mediana',
        crust: 'Clásica',
        addedIngredients: ['Queso Extra', 'Jamón'],
        price: 13.00,
        quantity: 1
      }
    ];

    const demoOrder: OrderState = {
      items: demoItems,
      status: 'preparando',
      estimatedMinutes: 18,
      progress: 25,
      address: 'Calle de la Valentía 42, 28014 Madrid',
      phone: '600 900 800',
      timestamp: new Date().toISOString()
    };

    setActiveOrder(demoOrder);
    
    // Smooth scroll with a slight delay to ensure container mounts first
    setTimeout(() => {
      scrollToSection('delivery-section');
    }, 150);
  };

  const totalCartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-zinc-800 selection:bg-[#CD212A] selection:text-white font-sans overflow-x-hidden antialiased">
      
      {/* Absolute top flash banner with mobile swipe/scroll support */}
      <AlertBanner onScrollToProducts={() => scrollToSection('favorites-section')} />
      
      {/* 1. TOP UTILITY HEADER BRANDING RAIL */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-zinc-200/80 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          
          {/* Hamburger Menu & Logo */}
          <div className="flex items-center gap-4">
            {/* Hamburger Button: 3 horizontal lines */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="group flex flex-col justify-between w-5 h-3.5 cursor-pointer focus:outline-none select-none shrink-0"
              aria-label="Abrir Menú"
            >
              <span className="w-full h-0.5 bg-zinc-900 rounded-sm transition-all group-hover:bg-[#CD212A]" />
              <span className="w-full h-0.5 bg-zinc-900 rounded-sm transition-all group-hover:bg-[#CD212A]" />
              <span className="w-full h-0.5 bg-zinc-900 rounded-sm transition-all group-hover:bg-[#CD212A]" />
            </button>

            {/* Logo & Brand Name */}
            <div className="flex items-center gap-2.5">
              {/* Visual Domino's Style Italian Logo */}
              <div className="relative w-8 h-8 select-none">
                <div className="absolute top-0 left-0 w-6 h-6 bg-[#CD212A] rounded-sm -rotate-6 border border-white shadow-xs flex items-center justify-center font-bold text-white text-[11px]">
                  🍕
                </div>
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#008C45] rounded-sm rotate-6 border border-white shadow-xs flex items-center justify-center font-bold text-white text-[8px]">
                  🇮🇹
                </div>
              </div>
              <div>
                <span className="text-sm sm:text-base font-display font-bold text-zinc-900 tracking-tight flex items-center gap-1 leading-none uppercase">
                  VALE'S <span className="text-[#CD212A] font-extrabold">PIZZA</span>
                </span>
                <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest block mt-1 leading-none font-mono">
                  La Auténtica Experiencia Artesanal 
                </span>
              </div>
            </div>
          </div>

          {/* Center Links (Optional, minimalist tags for high conversions) */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold text-zinc-500">
            <button onClick={() => scrollToSection('favorites-section')} className="hover:text-[#CD212A] transition-colors cursor-pointer">
              Carta
            </button>
            <button onClick={() => scrollToSection('promos-section')} className="hover:text-[#CD212A] transition-colors cursor-pointer">
              Promociones
            </button>
            <button onClick={() => scrollToSection('location-section')} className="hover:text-[#CD212A] transition-colors cursor-pointer">
              Dónde Encontrarnos
            </button>
            <button 
              onClick={() => {
                if (activeOrder) {
                  scrollToSection('delivery-section');
                } else {
                  handleTriggerDemoOrder();
                }
              }} 
              className="hover:text-[#CD212A] transition-colors cursor-pointer"
            >
              Rastrea tu Pizza
            </button>
          </nav>

          {/* Right Floating Cart Trigger button and contact label */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-[#008C45]">
              <Phone className="w-3.5 h-3.5 text-[#008C45]" />
              <span>Teléfono: <strong className="font-bold text-zinc-900 font-mono">900 123 456</strong></span>
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative px-4 py-2 bg-[#CD212A] hover:bg-[#b01c24] text-white rounded-md transition-all duration-150 active:scale-[0.98] group cursor-pointer flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
            >
              <ShoppingCart className="w-4 h-4 transition-transform group-hover:scale-105" />
              <span>Mi Pedido</span>
              <AnimatePresence>
                {totalCartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-[#008C45] text-white text-[10px] font-mono font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                  >
                    {totalCartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

        </div>
      </header>

      {/* 2. DYNAMIC LIVE ORDER TRACKER INJECTION PANEL */}
      <AnimatePresence>
        {activeOrder && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-zinc-50 border-b border-zinc-250"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
              <div className="bg-white border border-[#008C45]/20 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-[#008C45]/10 rounded-full text-[#008C45] text-lg font-sans">🍕</span>
                  <div>
                    <h4 className="font-display font-semibold text-zinc-900 text-sm md:text-base">¡Pedido en proceso de horneado en vivo!</h4>
                    <p className="text-xs text-zinc-450 mt-0.5">Sigue la preparación en el tracker inferior o pide más pizzas libremente.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('delivery-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                >
                  Ver Progreso en Vivo 🛵
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. HERO CONTAINER HERO SECTION (Primer pantallazo) */}
      <section className="relative overflow-hidden pt-16 pb-20 md:py-24 lg:py-28 bg-[#fafafa]">
        
        {/* Subtle geometric clean vector shadows */}
        <div className="absolute top-1/3 left-10 w-24 h-24 bg-zinc-200/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-zinc-200/40 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* HERO LEFT COLUMN: Conversion Hook Title & CTA Actions (6 cols) */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-200/50 text-[#008C45] rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
                <Sparkles className="w-3 h-3 text-[#008C45]" />
                <span>Envío express gratis en tu primer pedido</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-zinc-900 tracking-tight leading-1.0">
                La auténtica experiencia <span className="block text-[#CD212A] font-extrabold">entregada en minutos.</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-500 leading-relaxed font-normal max-w-xl mx-auto lg:mx-0">
                Pizzas recién hechas elaboradas con ingredientes seleccionados de origen local, masa artesanal de fermentación lenta y promociones online exclusivas para que disfrutes con estilo.
              </p>

              {/* Red-accented conversion primary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                
                {/* Red giant CTA 1 */}
                <button
                  onClick={() => scrollToSection('favorites-section')}
                  className="w-full sm:w-auto px-8 py-4 bg-[#CD212A] hover:bg-[#b01c24] text-white font-bold uppercase tracking-wider rounded-md text-xs shadow-xs transition-all duration-150 transform active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Pedir Ahora</span>
                  <Flame className="w-4 h-4 text-white animate-pulse" />
                </button>

                {/* White / Green border Action CTA 2 */}
                <button
                  onClick={() => scrollToSection('promos-section')}
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200 font-bold uppercase tracking-wider rounded-md text-xs shadow-xs transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Ver Ofertas</span>
                  <span className="text-[#008C45] font-bold text-sm">🔥</span>
                </button>

              </div>

              {/* Prompt Delivery Trust indicators */}
              <div className="pt-6 flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-3 text-[11px] font-bold text-zinc-400 font-mono uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#008C45]">●</span>
                  <span>Ingredientes Frescos</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#008C45]">●</span>
                  <span>Entrega Express</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#008C45]">●</span>
                  <span>4.8/5 Reseñas</span>
                </div>
              </div>

            </div>

            {/* HERO RIGHT COLUMN: Huge Delicious Pizza Image (6 cols) */}
            <div className="lg:col-span-6 relative flex justify-center">
              
              <div className="relative max-w-md md:max-w-lg overflow-hidden rounded-full shadow-lg p-1.5 bg-zinc-200/50">
                <img
                  src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80"
                  alt="Pizza caliente hecha a mano en horno de piedra"
                  className="rounded-full w-full object-cover aspect-square border-2 border-white transition-transform duration-[1500s] hover:rotate-12"
                  referrerPolicy="no-referrer"
                />

                {/* Hot steam animated graphic indicator badge */}
                <span className="absolute top-8 left-8 bg-[#CD212A] text-white font-extrabold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-sm border border-red-500 rotate-[-4deg] z-10">
                  🔥 RECIBIDA CALIENTE
                </span>

                {/* Star rating banner overlay */}
                <div className="absolute bottom-6 right-6 bg-white/95 text-zinc-900 p-4 rounded-xl flex items-center gap-3 border border-zinc-200 shadow-md backdrop-blur-xs z-10 max-w-xs scale-90 sm:scale-100">
                  <div className="w-8 h-8 rounded-full bg-[#008C45]/10 flex items-center justify-center text-base shrink-0">
                    🍕
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-[10px] text-zinc-500 font-bold mt-1 font-mono uppercase tracking-wider">Masa Artesanal Perfecta</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 5. SECCIÓN BLOQUE DE OFERTAS SPECIALS (Section 2) */}
      <section id="promos-section" className="py-20 bg-white border-y border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-500 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest mb-3">
              Ahorro Exclusivo
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-900 tracking-tight">
              Ofertas Online Exclusivas
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Haz clic en cualquier promoción para añadirla al instante a tu pedido con el descuento ya precargado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROMO_OFFERS.map((promo) => (
              <div
                key={promo.id}
                className="group relative bg-white border border-zinc-200/90 rounded-xl overflow-hidden shadow-xs hover:border-zinc-400 transition-all duration-300 flex flex-col justify-between"
              >
                
                {/* Image & badge overlay */}
                <div className="relative h-48 overflow-hidden bg-zinc-50 shrink-0">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-zinc-900 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs">
                    {promo.badge}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-display font-semibold text-zinc-900 tracking-tight leading-snug group-hover:text-[#CD212A] transition-colors">
                      {promo.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                      {promo.description}
                    </p>
                  </div>

                  {/* Pricing and Action trigger */}
                  <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider line-through decoration-red-500 font-mono">
                        {promo.originalPrice > 0 ? `${promo.originalPrice.toFixed(2)}€` : ''}
                      </span>
                      <span className="text-xl font-bold text-zinc-900 font-mono leading-none">
                        {promo.currentPrice === 0 ? 'Gratis' : `${promo.currentPrice.toFixed(2)}€`}
                      </span>
                    </div>

                    <button
                      onClick={() => handleApplyPromoOffer(promo.id)}
                      className="px-4 py-2 bg-zinc-950 hover:bg-zinc-800 text-white rounded-md text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Activar Oferta
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. SECCIÓN "LAS FAVORITAS" STAR PIZZAS (Section 3) */}
      <section id="favorites-section" className="py-20 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-500 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest mb-3">
              Masa y Sabor
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-900 tracking-tight">
              Nuestras Pizzas Estrella
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Nuestra reducida carta de máxima conversión. Menos opciones significa decisiones más rápidas y masa horneada al instante exacto.
            </p>
          </div>

          {/* 6 classic products grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POPULAR_PIZZAS.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                pizza={pizza}
                onAddToCart={handleAddToCart}
                onShowSuccessAlert={() => setIsCartOpen(true)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 8. PRUEBA SOCIAL SECTION (Section 4) */}
      <section className="py-20 bg-white border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-500 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest mb-3">
              Opiniones Reales
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-900 tracking-tight text-center">
              La Voz de Nuestros Comensales
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Nuestra mayor prioridad es tu satisfacción inmediata. Lee los comentarios de nuestros comensales habituales.
            </p>
          </div>

          <ReviewsSection reviews={SOCIAL_REVIEWS} />

        </div>
      </section>

      {/* 9. BRAND BENEFITS SECTION (Section 7) */}
      <section className="py-20 bg-white border-y border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            {/* Benefit column 1 */}
            <div className="space-y-4 p-8 border border-zinc-200 rounded-xl hover:bg-zinc-50/50 transition-colors duration-200">
              <div className="w-12 h-12 bg-zinc-100 text-[#CD212A] rounded-full flex items-center justify-center text-xl mx-auto shadow-xs">
                🚚
              </div>
              <h3 className="text-base font-display font-bold text-zinc-900">Entrega Rápida Express</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Repartidores dedicados en moto listos para volar a tu domicilio. Tu comida estrella siempre caliente y a tiempo.
              </p>
            </div>

            {/* Benefit column 2 */}
            <div className="space-y-4 p-8 border border-zinc-200 rounded-xl hover:bg-zinc-50/50 transition-colors duration-200">
              <div className="w-12 h-12 bg-zinc-100 text-[#008C45] rounded-full flex items-center justify-center text-xl mx-auto shadow-xs">
                🧀
              </div>
              <h3 className="text-base font-display font-bold text-zinc-900">Ingredientes Premium</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Quesos con Denominación de Origen protegida, deliciosas hortalizas frescas del día y masas naturales de fermentación reposada.
              </p>
            </div>

            {/* Benefit column 3 */}
            <div className="space-y-4 p-8 border border-zinc-200 rounded-xl hover:bg-zinc-50/50 transition-colors duration-200">
              <div className="w-12 h-12 bg-zinc-100 text-amber-600 rounded-full flex items-center justify-center text-xl mx-auto shadow-xs">
                🔥
              </div>
              <h3 className="text-base font-display font-bold text-zinc-900">Horneadas al Momento</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                No pre-cocinamos nada de antemano. Estiramos la masa y la doramos en el horno en los minutos posteriores a tu compra.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 10. REAL-TIME PROGRESS TRACKER SCREEN (Section 9) */}
      <AnimatePresence>
        {activeOrder && (
          <motion.section
            id="delivery-section"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-20 bg-zinc-950 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h2 className="text-lg font-display font-medium text-amber-400 uppercase tracking-widest text-center">
                  Estado del Reparto
                </h2>
                <p className="text-xs text-zinc-400 mt-2">
                  Preparamos tu pizza artesana con total higiene y entrega sin contacto.
                </p>
              </div>

              <OrderTracker
                order={activeOrder}
                onReset={() => {
                  setActiveOrder(null);
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
              />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 9.5 DONDE NOS PUEDES ENCONTRAR (Section 10) */}
      <section id="location-section" className="py-20 bg-white border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story/Location details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-100 text-zinc-650 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest">
                📍 Nuestros Locales
              </div>
              <h2 className="text-3xl font-display font-medium text-zinc-900 tracking-tight leading-tight">
                Visítanos y respira el auténtico aroma de la masa madre
              </h2>
              <p className="text-sm text-zinc-500 leading-relaxed font-normal">
                Disfruta de la fermentación en vivo. En nuestros locales a la vista, puedes ver a nuestros pizzeros artesanos estirando la masa a mano, añadiendo ingredientes importados de Italia y controlando el horneado de piedra a alta temperatura.
              </p>

              <div className="space-y-4 pt-2">
                {/* Location 1 */}
                <div className="p-4 border border-zinc-150 rounded-sm hover:border-zinc-300 transition-colors">
                  <h4 className="font-display font-bold text-zinc-900 text-sm flex items-center justify-between">
                    <span>Obrador Central - Madrid Centro</span>
                    <span className="text-[9px] text-[#008C45] font-mono font-bold px-2 py-0.5 bg-emerald-50 rounded-sm border border-emerald-150 uppercase tracking-widest">Horno de Piedra</span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">Calle del Prado 14, 28014 Madrid</p>
                  <p className="text-xs text-zinc-500 mt-2 flex items-center gap-1">
                    ☎️ <span className="font-mono font-bold text-zinc-800">910 234 567</span>
                  </p>
                </div>

                {/* Location 2 */}
                <div className="p-4 border border-zinc-150 rounded-sm hover:border-zinc-300 transition-colors">
                  <h4 className="font-display font-bold text-zinc-900 text-sm flex items-center justify-between">
                    <span>Obrador Chamberí - Valentía</span>
                    <span className="text-[9px] text-[#CD212A] font-mono font-bold px-2 py-0.5 bg-red-50 rounded-sm border border-red-150 uppercase tracking-widest">Piedra Volcánica</span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">Paseo de Eduardo Dato 8, 28010 Madrid</p>
                  <p className="text-xs text-zinc-500 mt-2 flex items-center gap-1">
                    ☎️ <span className="font-mono font-bold text-zinc-800">910 987 654</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Visual artisanal details & mock visual map */}
            <div className="lg:col-span-7">
              <div className="border border-zinc-250 p-2 bg-[#fafafa] rounded-lg">
                <div className="relative h-96 w-full rounded-sm overflow-hidden bg-zinc-200">
                  {/* Visual representation of an artisanal bakery / map */}
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                    alt="Artesanal prep"
                    className="w-full h-full object-cover brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-zinc-950/40 flex flex-col justify-end p-6 text-white text-left">
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-emerald-400">Ingredientes de Origen Protegido</span>
                    <h3 className="text-lg font-display font-semibold mt-1 text-white">Nuestra Filosofía de Cocción Lenta</h3>
                    <p className="text-xs text-zinc-300 mt-1 max-w-md font-normal leading-relaxed">
                      Utilizamos harina de molienda de piedra tipo 00, Passata de tomates San Marzano D.O.P., y Mozzarella fresca fior di latte. Respetar las 48 horas de fermentación con masa madre evita la pesacez estomacal tradicional.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDIONS (Section 8) */}
      <section className="py-20 bg-[#fafafa] border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-150 text-zinc-600 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest mb-3">
              Resuelve tus Dudas
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-zinc-900 text-center">
              Preguntas Frecuentes
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Queremos que tu experiencia sea totalmente fluida. Aquí tienes respuestas rápidas para tus dudas de compra.
            </p>
          </div>

          <FAQSection items={FAQ_ITEMS} />

        </div>
      </section>

      {/* 12. FINAL CALL TO ACTION BANNER (Section 9) */}
      <section className="py-20 md:py-28 bg-[#CD212A] text-white relative overflow-hidden">
        
        {/* Subtle decorative geometry */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-50px] left-[-50px] w-80 h-80 bg-black/10 rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-4xl block">🍕</span>
          
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-none text-white">
            ¿Listo para tu próxima pizza?
          </h2>

          <p className="text-xs md:text-sm text-red-100 max-w-md mx-auto leading-relaxed">
            Elige tus ingredientes, aprovecha los cupones descuento online y disfruta de la cena perfecta hoy mismo.
          </p>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => {
                scrollToSection('favorites-section');
              }}
              className="px-8 py-3.5 bg-white text-zinc-950 font-bold text-xs uppercase tracking-widest rounded-sm shadow-xl hover:bg-zinc-50 transition-all cursor-pointer"
            >
              Pedir Ahora
            </button>
          </div>

          <p className="text-[10px] text-red-200 font-mono uppercase tracking-wider">
            * Disponible para entregas en menos de 30 minutos o recogida directa en local
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-500 py-16 border-t border-zinc-900 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="flex justify-center gap-8 font-mono uppercase tracking-wider text-[10px] font-bold text-zinc-400">
            <button onClick={() => scrollToSection('favorites-section')} className="hover:text-white transition-colors cursor-pointer">Carta</button>
            <button onClick={() => scrollToSection('promos-section')} className="hover:text-white transition-colors cursor-pointer">Promociones</button>
            <button onClick={() => scrollToSection('location-section')} className="hover:text-white transition-colors cursor-pointer">Dónde Encontrarnos</button>
            <button onClick={() => scrollToSection('faq-section')} className="hover:text-white transition-colors cursor-pointer">Soporte</button>
          </div>
          
          <p className="max-w-md mx-auto leading-relaxed text-zinc-650">
            © 2026 Vale's Pizza España S.A. Todos los derechos reservados. Las imágenes son representativas de productos calientes recién horneados. Comprometidos con un consumo inteligente y alimentación balanceada.
          </p>
        </div>
      </footer>

      {/* SHOPPING CART OVERLAY MODAL DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      {/* BURGER NAVIGATION SIDEBAR DRAWER */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={(sectionId) => {
          if (sectionId === 'active-order-trigger') {
            handleTriggerDemoOrder();
          } else {
            scrollToSection(sectionId);
          }
        }}
        hasActiveOrder={!!activeOrder}
        onTriggerDemoOrder={handleTriggerDemoOrder}
      />

    </div>
  );
}
