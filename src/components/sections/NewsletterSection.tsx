'use client';

import { useState } from 'react';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: formRef, isVisible: formVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -50px 0px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe email:', email);
    setEmail('');
  };

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-8 lg:mb-12 scroll-fade-down ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-black mb-4">
            subscribe to our newsletter
          </h2>
          <p className="capitalize font-['Poppins'] text-[14px] lg:text-[16px] text-[#524f4f]">
            Get updates for new classes and new products
          </p>
        </div>

        {/* Newsletter Form */}
        <form 
          ref={formRef}
          onSubmit={handleSubmit} 
          className={`max-w-3xl mx-auto scroll-scale ${formVisible ? 'visible' : ''}`}
        >
          <div className="relative flex flex-col sm:flex-row gap-4 sm:gap-0 items-stretch sm:items-center bg-white rounded-[43.5px] shadow-[-2px_2px_10px_1px_rgba(0,0,0,0.2)] p-3 sm:p-4 transition-all duration-300 hover:shadow-[-2px_4px_15px_2px_rgba(0,0,0,0.3)]">
            <input
              type="email"
              placeholder="your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow capitalize font-['Poppins'] text-[18px] lg:text-[25px] text-[#524f4f] px-6 py-3 sm:py-2 bg-transparent outline-none placeholder:capitalize transition-all duration-300 focus:scale-105"
              required
            />
            <Button
              type="submit"
              size="md"
              className="rounded-[43.5px] px-8 lg:px-12 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-[0px_4px_12px_0px_rgba(255,111,89,0.4)]"
            >
              subscribe
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
