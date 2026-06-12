import React from 'react';
import { Review } from '../types';
import { Star, ShieldCheck } from 'lucide-react';

interface ReviewsSectionProps {
  reviews: Review[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <div id="social-proof-section" className="space-y-12 py-6">
      
      {/* 3 columns Trust highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        
        {/* Metric 1 */}
        <div className="bg-white border border-zinc-200 rounded-xl p-8 hover:border-zinc-300 transition-all duration-200">
          <div className="flex justify-center mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
            ))}
          </div>
          <p className="text-2xl font-display font-bold text-zinc-900 tracking-tight mt-3">
            +2 Millones
          </p>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono mt-1">
            Pizzas Servidas
          </p>
          <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed">
            Llevando felicidad y masa crujiente a miles de hogares españoles cada día.
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-8 hover:border-zinc-300 transition-all duration-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-zinc-900 text-white text-[8px] font-bold px-2 py-0.5 uppercase tracking-widest rounded-bl-sm">
            Destacado
          </div>
          <div className="text-2xl font-display font-extrabold text-[#008C45] tracking-tight mb-2 font-mono">
            ★ 4.8 / 5
          </div>
          <p className="text-base font-bold text-zinc-900 uppercase tracking-wide">
            Calificación Media
          </p>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono mt-1">
            Más de 150.000 clientes
          </p>
          <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed">
            Recomendada ampliamente por su frescura, rapidez de respuesta y sabor genuino.
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-zinc-200 rounded-xl p-8 hover:border-zinc-300 transition-all duration-200">
          <div className="text-2xl mb-2">⚡</div>
          <p className="text-2xl font-display font-bold text-zinc-900 tracking-tight mt-1">
            &lt; 30 Minutos
          </p>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono mt-1">
            Compromiso Express
          </p>
          <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed">
            Si no llega caliente a tu puerta, te devolvemos tu dinero o compensamos al instante.
          </p>
        </div>

      </div>

      {/* Trust Platforms Badges Icons */}
      <div className="bg-zinc-50 rounded-lg p-5 flex flex-wrap items-center justify-around gap-6 border border-zinc-250">
        
        {/* Google Reviews */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-xs text-zinc-800 uppercase tracking-wider font-mono">Google Reviews</span>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
            ))}
            <span className="text-[11px] font-bold text-zinc-650 pl-1">4.9 / 5</span>
          </div>
        </div>

        {/* Trustpilot */}
        <div className="flex items-center gap-1.5">
          <span className="font-mono uppercase tracking-wider font-bold text-emerald-600 text-xs">
            ★ Trustpilot
          </span>
          <span className="text-[11px] font-bold text-zinc-655">Excelente (4.8)</span>
        </div>

        {/* Uber/App store delivery */}
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
          <span>🛵 Delivery Express</span>
          <span className="bg-emerald-50 text-emerald-700 text-[9px] px-2 py-0.5 rounded-sm font-bold">
            99.2% a tiempo
          </span>
        </div>

      </div>

      {/* Custom Testimonial Cards Layout (3 column carousel-like cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="bg-white border border-zinc-200 rounded-lg p-6 space-y-4 flex flex-col justify-between hover:border-zinc-300 transition-colors relative"
          >
            <div className="space-y-3">
              {/* Rating stars */}
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[8px] font-mono bg-zinc-100 text-zinc-500 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  {review.platform}
                </span>
              </div>

              {/* Text comment */}
              <p className="text-xs text-zinc-600 leading-relaxed italic font-normal">
                "{review.comment}"
              </p>
            </div>

            {/* Author Profile Card info */}
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-bold text-zinc-800 text-xs flex items-center gap-1">
                  {review.name}
                  {review.verified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 fill-emerald-50 animate-pulse bg-emerald-50 rounded-full" />
                  )}
                </p>
                <span className="text-[10px] text-emerald-600 font-medium">Verificado</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
