"use client";

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function HeroVideo() {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const db = useFirestore();

  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const mediaRef = useMemoFirebase(() => config?.heroMediaId ? doc(db, "media", config.heroMediaId) : null, [db, config?.heroMediaId]);
  const { data: heroMedia } = useDoc(mediaRef);

  const thumbRef = useMemoFirebase(() => config?.heroThumbId ? doc(db, "media", config.heroThumbId) : null, [db, config?.heroThumbId]);
  const { data: heroThumb } = useDoc(thumbRef);

  const fallbackImage = PlaceHolderImages.find(img => img.id === 'hero-video-alt');
  const defaultImageUrl = fallbackImage?.imageUrl || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1920&h=1080&auto=format&fit=crop";

  const videoUrl = heroMedia?.mediaType === 'video' ? heroMedia.fileUrl : null;
  const imageUrl = heroMedia?.mediaType === 'image' ? heroMedia.fileUrl : (heroThumb?.fileUrl || defaultImageUrl);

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
      <div className="absolute inset-0 z-0">
        {videoUrl ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-60"
            poster={heroThumb?.fileUrl || undefined}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          imageUrl && (
            <Image
              src={imageUrl}
              alt="Studio Hero"
              fill
              className="object-cover opacity-50"
              priority
            />
          )
        )}
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="reveal-on-scroll font-headline text-3xl sm:text-5xl md:text-8xl font-light uppercase tracking-tighter mb-6 text-white leading-[0.85]">
          Crafted For <br className="sm:hidden" /><span className="italic">Eternity</span>
        </h1>
        <p className="reveal-on-scroll font-body text-sm sm:text-lg md:text-xl text-foreground/80 max-w-2xl mb-12">
          Experience the intersection of traditional Zimbabwean craftsmanship and modern architectural design.
        </p>
        <div className="reveal-on-scroll">
          <Link href="/collections">
            <button className="px-10 py-4 bg-white text-black font-headline text-[10px] uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all duration-300">
              Discover Collection
            </button>
          </Link>
        </div>
      </div>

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

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden sm:flex">
        <span className="font-headline text-[10px] uppercase tracking-[0.4em] text-foreground/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground/40 to-transparent" />
      </div>
    </section>
  );
}