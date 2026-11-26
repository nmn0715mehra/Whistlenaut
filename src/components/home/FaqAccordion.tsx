'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((faq, index) => {
        const isOpen = openFaq === index;
        return (
          <div 
            key={index} 
            className={`bg-white rounded-xl overflow-hidden shadow-card transition-all duration-200 ${
              isOpen 
                ? 'border-2 border-sage border-l-4 shadow-lift' 
                : 'border border-sand-border hover:border-sage'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(index)}
              aria-expanded={isOpen}
              className={`w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage transition-colors ${
                isOpen ? 'bg-sage-wash/40' : 'hover:bg-sand-50/70'
              }`}
            >
              <span className={`font-serif text-lg font-semibold transition-colors ${isOpen ? 'text-deep-sage' : 'text-navy'}`}>
                {faq.question}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-sage text-white' : 'bg-sage-wash text-sage'}`}>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`} 
                />
              </div>
            </button>

            {isOpen && (
              <div className="px-6 pb-6 pt-3 text-sm sm:text-base text-navy/90 leading-relaxed border-t border-sage/20 bg-sage-wash/15">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
