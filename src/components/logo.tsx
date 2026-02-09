"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'nav' | 'footer' | 'hero';
}

export function Logo({ className, variant = 'nav' }: LogoProps) {
  const isNav = variant === 'nav';
  const isHero = variant === 'hero';

  return (
    <div className={cn("flex flex-col items-center gap-0", className)}>
      <svg
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-auto transition-all duration-500",
          isNav ? "h-6 sm:h-8" : isHero ? "h-16 sm:h-24 mb-4" : "h-12 sm:h-16 mb-2"
        )}
      >
        {/* Stylized Script Y */}
        <path
          d="M38 18C34 18 30 22 30 28C30 35 36 40 42 38C48 35 52 25 48 15C45 8 35 5 30 10C25 15 25 25 32 32"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="text-primary"
        />
        
        {/* Diamond Icon */}
        <g transform="translate(58, 12) scale(0.6)">
          <path
            d="M15 0L30 12L15 30L0 12L15 0Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <path d="M0 12H30M15 0V30M5 18L25 18" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
          {/* Sparkles */}
          <circle cx="2" cy="2" r="1" fill="currentColor" className="animate-pulse" />
          <circle cx="28" cy="5" r="0.8" fill="currentColor" className="animate-pulse" />
          <circle cx="15" cy="-5" r="1.2" fill="currentColor" className="animate-pulse" />
        </g>
      </svg>
      
      {!isNav && (
        <div className="flex flex-col items-center text-center">
          <span className={cn(
            "font-headline uppercase tracking-[0.4em] leading-none",
            isHero ? "text-2xl sm:text-4xl" : "text-base sm:text-xl"
          )}>
            Yaso
          </span>
          <span className={cn(
            "font-body uppercase tracking-[0.5em] opacity-40 mt-1",
            isHero ? "text-[8px] sm:text-[10px]" : "text-[7px] sm:text-[8px]"
          )}>
            Jewellery Designs
          </span>
        </div>
      )}
      
      {isNav && (
        <span className="font-headline text-xs sm:text-sm uppercase tracking-[0.3em] ml-2">Yaso</span>
      )}
    </div>
  );
}