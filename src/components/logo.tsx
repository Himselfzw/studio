
"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'nav' | 'footer' | 'hero';
  src?: string;
}

/**
 * Architectural Yaso Logo Component
 * Swaps the central visual mark for a custom image if provided, 
 * while maintaining the studio's typographic narrative.
 */
export function Logo({ className, variant = 'nav', src }: LogoProps) {
  const isNav = variant === 'nav';
  const isHero = variant === 'hero';

  // Shared classes for the visual mark (Image or SVG) to maintain consistent proportions
  const visualClasses = cn(
    "w-auto transition-all duration-700 ease-in-out object-contain",
    isNav ? "h-8 sm:h-10" : isHero ? "h-20 sm:h-32 mb-6" : "h-14 sm:h-20 mb-4"
  );

  return (
    <div className={cn(
      "flex items-center gap-0", 
      isNav ? "flex-row" : "flex-col", 
      className
    )}>
      {/* Visual Mark: Custom Image or Default Architectural SVG */}
      {src ? (
        <img
          src={src}
          alt="Studio Logo"
          className={visualClasses}
        />
      ) : (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={visualClasses}
        >
          <path
            d="M50 5L95 50L50 95L5 50L50 5Z"
            stroke="currentColor"
            strokeWidth="1"
            className="text-white/20"
          />
          <path
            d="M30 30L50 50M70 30L50 50M50 50V80"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            className="text-primary"
          />
          <circle 
            cx="50" 
            cy="50" 
            r="2.5" 
            fill="currentColor" 
            className="text-primary animate-pulse" 
          />
          <path
            d="M50 15V25M85 50H75M50 85V75M15 50H25"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-white/10"
          />
        </svg>
      )}
      
      {/* Narrative Typography (Hero / Footer) */}
      {!isNav && (
        <div className="flex flex-col items-center text-center">
          <span className={cn(
            "font-headline uppercase tracking-[0.5em] leading-none transition-all duration-700",
            isHero ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"
          )}>
            Yaso
          </span>
          <div className="flex items-center gap-4 mt-2 opacity-40">
            <div className="h-px w-8 bg-current" />
            <span className={cn(
              "font-body uppercase tracking-[0.6em] whitespace-nowrap",
              isHero ? "text-[10px] sm:text-[12px]" : "text-[8px] sm:text-[9px]"
            )}>
              Jewellery Designs
            </span>
            <div className="h-px w-8 bg-current" />
          </div>
        </div>
      )}
      
      {/* Branding (Navigation) */}
      {isNav && (
        <div className="flex items-center ml-3">
          <div className="h-4 w-px bg-white/10 mr-3 hidden sm:block" />
          <span className="font-headline text-sm sm:text-base uppercase tracking-[0.4em]">Yaso</span>
        </div>
      )}
    </div>
  );
}
