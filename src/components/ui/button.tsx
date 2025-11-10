'use client';

import React, { useState, useRef } from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  onClick,
  type = 'button'
}: ButtonProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleId = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = rippleId.current++;
    
    setRipples(prev => [...prev, { id, x, y }]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);
    
    onClick?.();
  };

  const baseStyles = "relative rounded-[12px] capitalize font-['Poppins'] font-medium transition-all duration-300 overflow-hidden hover:opacity-90 hover:scale-105 active:scale-95";
  
  const variantStyles = {
    primary: 'bg-[#ff6f59] text-white hover-glow',
    secondary: 'bg-white text-black hover:shadow-lg',
    white: 'bg-white text-[#ff6f59] hover:shadow-lg',
  };
  
  const sizeStyles = {
    sm: 'px-6 py-2 text-[16px]',
    md: 'px-8 py-3 text-[20px]',
    lg: 'px-9 py-4 text-[25px]',
  };
  
  return (
    <button
      ref={buttonRef}
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      onClick={handleClick}
    >
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="ripple-effect"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            marginLeft: '-10px',
            marginTop: '-10px',
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
