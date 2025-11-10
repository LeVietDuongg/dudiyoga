'use client';

import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import imgRectangle4 from "figma:asset/5a89f538615895b2a3a4775adf4cf20fc72a947a.png";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-[500px] sm:h-[600px] lg:h-[854px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          alt="Yoga practice"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          src={imgRectangle4}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-4xl text-center mx-auto space-y-6 lg:space-y-8">
          <h1 
            className={`capitalize font-['Poppins'] font-extrabold text-[40px] sm:text-[60px] lg:text-[80px] text-white leading-[1.275] transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 -translate-y-10'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <span className="inline-block">Home for online yoga</span>
          </h1>
          <p 
            className={`capitalize font-['Poppins'] text-[18px] sm:text-[22px] lg:text-[25px] text-white leading-[1.615] max-w-3xl mx-auto transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.4s' }}
          >
            Stream hundreds of expertly led yoga & meditation classes on any device.
          </p>
          <div 
            className={`pt-4 transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.6s' }}
          >
            <Button size="lg" className="text-[18px] sm:text-[22px] lg:text-[25px] animate-bounce hover:animate-none">
              start your free trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
