import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQSectionProps {
  items: FAQItem[];
}

export default function FAQSection({ items }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>('faq-1'); // default first open to show functionality

  const toggle = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <div id="faq-section" className="max-w-3xl mx-auto space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="border border-zinc-200 rounded-lg overflow-hidden bg-white shadow-xs transition-colors duration-250"
          >
            {/* Header Button */}
            <button
              onClick={() => toggle(item.id)}
              className="w-full p-4.5 flex items-center justify-between gap-4 text-left font-bold text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="text-xs md:text-sm pr-2 text-zinc-800 uppercase tracking-wide font-sans">{item.question}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Answer Content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="p-4.5 pt-0 border-t border-zinc-100 text-xs text-zinc-500 leading-relaxed bg-[#fafafa]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
