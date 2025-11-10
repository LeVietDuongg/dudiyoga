'use client';

import { useState } from 'react';
import { TestimonialCard } from '../cards/TestimonialCard';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import imgEllipse3 from "figma:asset/619ba24e46701404bd1523af89870a68c9f9e1c9.png";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ triggerOnce: true });
  const { elementRef: cardRef, isVisible: cardVisible } = useScrollAnimation({ triggerOnce: true, rootMargin: '0px 0px -50px 0px' });

  const testimonials = [
    {
      quote: 'Excellent Yoga classes of all levels. Many teachers are amazing. I love Bernie Clark. I have many of my therapy patients join Yoga International.',
      author: {
        name: 'John Smith',
        image: imgEllipse3,
      },
      rating: 4,
    },
    {
      quote: 'Amazing experience with professional instructors. The variety of classes available is impressive and the platform is very user-friendly.',
      author: {
        name: 'Jane Doe',
        image: imgEllipse3,
      },
      rating: 5,
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-neutral-100 py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-8 lg:mb-12 scroll-fade-down ${headerVisible ? 'visible' : ''}`}
        >
          <h2 className="capitalize font-['Poppins'] font-bold text-[32px] lg:text-[40px] text-black mb-2">
            testimonials
          </h2>
          <p className="font-['Poppins'] text-[14px] lg:text-[16px] text-black">
            what members are saying
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div ref={cardRef} className={`relative max-w-5xl mx-auto scroll-scale ${cardVisible ? 'visible' : ''}`}>
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 hover:opacity-70 transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <svg className="w-8 h-16" fill="none" viewBox="0 0 37 66">
              <path d="M34.851 1.4253L2.85096 32.9253L34.851 64.4253" stroke="#505050" strokeWidth="4" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 hover:opacity-70 transition-all duration-300 hover:scale-110 rotate-180"
            aria-label="Next testimonial"
          >
            <svg className="w-8 h-16" fill="none" viewBox="0 0 37 66">
              <path d="M34.851 1.4253L2.85096 32.9253L34.851 64.4253" stroke="#505050" strokeWidth="4" />
            </svg>
          </button>

          {/* Testimonial Card */}
          <div key={currentIndex} className="animate-fade-in">
            <TestimonialCard {...testimonials[currentIndex]} />
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-4 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`size-[15px] rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentIndex ? 'bg-[#ff6f59] scale-125' : 'bg-[#d9d9d9]'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
