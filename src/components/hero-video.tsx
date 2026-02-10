"use client";

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export function HeroVideo() {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-video-alt');

  // Placeholder video URL - set to null to avoid empty src console errors.
  const videoUrl = null;

  const togglePlay = () => {
    if (videoRef.current && videoUrl) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative h-[85vh] sm:h-screen w-full overflow-hidden bg-black">
      {/* Editorial Video / Image Fallback */}
      <div className="absolute inset-0 z-0">
        {videoUrl ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-60"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover opacity-50"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="reveal-on-scroll font-headline text-3xl sm:text-5xl md:text-8xl font-light uppercase tracking-tighter mb-6 text-white leading-none">
          Crafted For <br className="sm:hidden" /><span className="italic">Eternity</span>
        </h1>
        <p className="reveal-on-scroll font-body text-sm sm:text-lg md:text-xl text-foreground/80 max-w-2xl mb-12">
          Experience the intersection of traditional Zimbabwean craftsmanship and modern architectural design.
        </p>
        <div className="reveal-on-scroll flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/collections" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-4 bg-white text-black font-headline text-[10px] uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all duration-300">
              Discover Collection
            </button>
          </Link>
        </div>
      </div>

      {/* Video Control - Only shown if a video source exists */}
      {videoUrl && (
        <button 
          onClick={togglePlay}
          className="absolute bottom-12 right-12 z-20 p-4 border border-white/20 rounded-full hover:bg-white/10 transition-colors group"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          ) : (
            <Play className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          )}
        </button>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden sm:flex">
        <span className="font-headline text-[10px] uppercase tracking-[0.4em] text-foreground/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground/40 to-transparent" />
      </div>
    </section>
  );
}