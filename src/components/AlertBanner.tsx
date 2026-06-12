import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer, Zap } from 'lucide-react';

interface AlertBannerProps {
  onScrollToProducts: () => void;
}

export default function AlertBanner({ onScrollToProducts }: AlertBannerProps) {
  // Start countdown from exactly 04:11:28 as requested by the user
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 11 * 60 + 28);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 11 * 60 + 28)); // loops back for UI safety
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const pad = (num: number) => String(num).padStart(2, '0');

    return `${pad(hours)}:${pad(minutes)}:${pad(secs)}`;
  };

  return (
    <div className="bg-[#CD212A] text-white py-3 md:py-3.5 px-4 overflow-hidden border-b border-orange-100/10 select-none relative z-50">
      {/* Scrollable container for mobile so user can swipe left/right to view the promo banner content */}
      <div className="max-w-7xl mx-auto overflow-x-auto scrollbar-none flex items-center justify-between gap-6 touch-pan-x">
        
        {/* Left Side Ticker: Flash promotion detail */}
        <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
          <Zap className="w-4 h-4 text-white fill-white shrink-0 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-sans font-black uppercase tracking-wider flex items-center gap-2">
            <span className="bg-white text-[#CD212A] text-[9px] px-1.5 py-0.5 rounded-xs font-black">OFERTA FLASH ONLINE</span>
            <span className="text-zinc-100 font-extrabold">• 2X1 EN TODAS NUESTRAS PIZZAS MEDIANAS</span>
          </span>
        </div>

        {/* Right Side: Timer & Action Button */}
        <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
          {/* Live countdown timer clock */}
          <div className="bg-[#1f1f1f] border border-white/10 rounded-sm px-3.5 py-1.5 flex items-center gap-2 text-[11px] font-mono font-bold text-white tracking-widest leading-none justify-center">
            <Timer className="w-3.5 h-3.5 text-zinc-300" />
            <span>{formatTime(secondsLeft)}</span>
          </div>

          {/* CTA convert button */}
          <button
            onClick={onScrollToProducts}
            className="bg-white hover:bg-zinc-100 text-zinc-950 font-extrabold uppercase text-[9px] tracking-widest px-4 py-2 rounded-sm transition-all cursor-pointer active:scale-95 shadow-sm shrink-0"
          >
            Activar Cupón
          </button>
        </div>

      </div>
    </div>
  );
}
