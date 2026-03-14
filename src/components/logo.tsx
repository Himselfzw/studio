
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'nav' | 'footer' | 'hero';
  src?: string;
}

/**
 * Re-imagined Yaso Logo Component
 * Supports both a default architectural SVG and a user-uploaded image logo.
 */
export function Logo({ className, variant = 'nav', src }: LogoProps) {
  const isNav = variant === 'nav';
  const isHero = variant === 'hero';

  // If a custom logo URL is provided, render it instead of the default SVG
  if (src) {
    const sizeClasses = cn(
      "relative transition-all duration-700 ease-in-out",
      isNav ? "h-6 sm:h-8 w-auto" : isHero ? "h-16 sm:h-24 w-auto mb-6" : "h-12 sm:h-16 w-auto mb-4"
    );

    return (
      <div className={cn("flex flex-col items-center gap-0", className)}>
        <div className={sizeClasses}>
          <img
            src={src}
            alt="Studio Logo"
            className="h-full w-auto object-contain"
          />
        </div>
        {!isNav && (
          <div className="flex flex-col items-center text-center">
            <span className={cn(
              "font-headline uppercase tracking-[0.5em] leading-none transition-all duration-700",
              isHero ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
            )}>
              Yaso
            </span>
          </div>
        )}
      </div>
    );
  }

  // Fallback to the default architectural SVG
  return (
    <div className={cn("flex flex-col items-center gap-0", className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-auto transition-all duration-700 ease-in-out",
          isNav ? "h-8 sm:h-10" : isHero ? "h-20 sm:h-32 mb-6" : "h-14 sm:h-20 mb-4"
        )}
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
      
      {isNav && (
        <div className="flex items-center ml-3">
          <div className="h-4 w-px bg-white/10 mr-3 hidden sm:block" />
          <span className="font-headline text-sm sm:text-base uppercase tracking-[0.4em]">Yaso</span>
        </div>
      )}
    </div>
  );
}
