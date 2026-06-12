import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { OrderState, OrderStatus } from '../types';
import { ChefHat, Flame, Bike, ClipboardCheck, Smile, Clock, MapPin, Phone } from 'lucide-react';

interface OrderTrackerProps {
  order: OrderState;
  onReset: () => void;
}

const STEPS: { status: OrderStatus; label: string; icon: any; color: string; desc: string }[] = [
  {
    status: 'recibido',
    label: 'Recibido',
    icon: ClipboardCheck,
    color: '#343434',
    desc: 'Orden registrada.'
  },
  {
    status: 'preparando',
    label: 'Masa',
    icon: ChefHat,
    color: '#008C45',
    desc: 'Estirando ingredientes.'
  },
  {
    status: 'horneando',
    label: 'Horno',
    icon: Flame,
    color: '#FBBF24',
    desc: 'Piedra a 350ºC.'
  },
  {
    status: 'reparto',
    label: 'Reparto',
    icon: Bike,
    color: '#CD212A',
    desc: 'Reparto Express.'
  },
  {
    status: 'entregado',
    label: 'Entregado',
    icon: Smile,
    color: '#16A34A',
    desc: '¡Buen provecho!'
  }
];

export default function OrderTracker({ order, onReset }: OrderTrackerProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('recibido');
  const [timeLeft, setTimeLeft] = useState(25); // Minutes
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Automatically advance simulation steps for a fun interactive preview!
  useEffect(() => {
    // Phase 1: Set initial
    setCurrentStatus(order.status);
    
    // Timer to countdown minutes slightly over time
    const minTimer = setInterval(() => {
      setTimeLeft(prev => (prev > 1 ? prev - 1 : 1));
    }, 15000);

    // Advanced stages automatically for simulated feedback
    const stageTransition = setInterval(() => {
      setActiveStepIndex(prevIndex => {
        if (prevIndex < STEPS.length - 1) {
          const nextIndex = prevIndex + 1;
          setCurrentStatus(STEPS[nextIndex].status);
          if (nextIndex === STEPS.length - 1) {
            setTimeLeft(0);
          } else {
            setTimeLeft(Math.max(5, 25 - nextIndex * 6));
          }
          return nextIndex;
        }
        return prevIndex;
      });
    }, 8500); // changes status every 8.5 seconds for display testing

    return () => {
      clearInterval(minTimer);
      clearInterval(stageTransition);
    };
  }, [order.status]);

  const percentage = (activeStepIndex / (STEPS.length - 1)) * 100;

  return (
    <div className="bg-white border border-zinc-200 rounded-lg p-6 md:p-8 max-w-3xl mx-auto my-6">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-zinc-150 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-sm text-[9px] font-mono font-bold uppercase tracking-widest mb-3 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Sigue tu pedido en vivo (Simulado)
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-zinc-900 tracking-tight">
            ¡Tu Pizza está en Camino! 🚀
          </h3>
          <p className="text-xs text-zinc-500 mt-1 max-w-sm">
            Horneamos con pasión y repartimos a toda velocidad. Los ingredientes ya están fundiéndose.
          </p>
        </div>

        {/* Big countdown panel */}
        <div className="bg-[#fafafa] border border-zinc-200 rounded-sm p-4 flex items-center gap-3.5 min-w-[200px]">
          <Clock className="w-5 h-5 text-[#CD212A]" />
          <div>
            <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest font-mono">Entrega estimada en:</p>
            <p className="text-xl font-bold font-mono tracking-tight text-zinc-900 leading-none mt-1">
              {timeLeft > 0 ? `${timeLeft} Minutos` : '¡Ya está aquí! 🎉'}
            </p>
          </div>
        </div>
      </div>

      {/* Progress Scooter Tracker Road */}
      <div className="my-10">
        <div className="relative h-1 bg-zinc-100 rounded-full w-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6 }}
            className="absolute left-0 top-0 bottom-0 bg-[#CD212A]"
          />
        </div>

        {/* Step Nodes Row */}
        <div className="grid grid-cols-5 gap-1 mt-6 relative">
          {STEPS.map((step, idx) => {
            const IconComponent = step.icon;
            const isCompleted = idx <= activeStepIndex;
            const isActive = idx === activeStepIndex;

            return (
              <div key={step.status} className="flex flex-col items-center text-center">
                <div
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-350 ${
                    isActive
                      ? 'bg-zinc-900 text-white border-zinc-900 scale-105 shadow-xs'
                      : isCompleted
                      ? 'bg-zinc-100 text-zinc-700 border-zinc-300'
                      : 'bg-[#fafafa] text-zinc-300 border-zinc-200'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                </div>
                <p className={`text-[9px] font-mono uppercase tracking-wider mt-2.5 font-bold transition-colors ${
                  isActive ? 'text-zinc-900' : isCompleted ? 'text-zinc-650' : 'text-zinc-400'
                }`}>
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delivery Address panel info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#fafafa] border border-zinc-200 rounded-sm p-4 text-xs">
        <div className="flex gap-2.5">
          <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-zinc-400 font-mono uppercase tracking-wider text-[8px] mb-0.5">Dirección de Envío</p>
            <p className="text-zinc-800 font-medium">{order.address}</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Phone className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-zinc-400 font-mono uppercase tracking-wider text-[8px] mb-0.5">Teléfono de Enlace</p>
            <p className="text-zinc-800 font-mono">{order.phone}</p>
          </div>
        </div>
      </div>

      {/* Reset view CTA button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={onReset}
          className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-sm text-[10px] uppercase tracking-widest transition-colors duration-205 flex items-center gap-2 cursor-pointer"
        >
          Pedir Otra Pizza
        </button>
      </div>
    </div>
  );
}
