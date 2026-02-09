
"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const materials = [
  {
    id: 'gold',
    name: '18K Yellow Gold',
    description: 'Sustainably sourced, recycled gold refined to its purest brilliance.',
    imageId: 'material-gold'
  },
  {
    id: 'sapphire',
    name: 'Royal Sapphire',
    description: 'Each sapphire is hand-selected for its unique depth of color and clarity.',
    imageId: 'material-sapphire'
  },
  {
    id: 'diamond',
    name: 'Brilliant Diamond',
    description: 'Conflict-free stones, precision cut to maximize internal fire.',
    imageId: 'material-diamond'
  }
];

export function MaterialSection() {
  const [activeMaterial, setActiveMaterial] = useState(materials[0]);

  return (
    <section className="py-24 px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll">
            <span className="text-primary font-headline text-xs uppercase tracking-[0.3em] mb-4 block">Materiality</span>
            <h2 className="font-headline text-4xl md:text-6xl uppercase tracking-tight mb-8">
              The Purest <br/><span className="italic text-muted-foreground">Essence</span>
            </h2>
            
            <div className="flex flex-col gap-8">
              {materials.map((m) => (
                <div 
                  key={m.id}
                  onMouseEnter={() => setActiveMaterial(m)}
                  className={`cursor-pointer transition-all duration-300 border-l-2 pl-6 ${
                    activeMaterial.id === m.id ? 'border-primary' : 'border-white/10 opacity-40 hover:opacity-100'
                  }`}
                >
                  <h4 className="font-headline text-lg uppercase mb-2">{m.name}</h4>
                  <p className="font-body text-sm max-w-md">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative aspect-square reveal-on-scroll">
            <div className="absolute -inset-4 border border-white/5 animate-pulse" />
            {materials.map((m) => {
              const imgData = PlaceHolderImages.find(img => img.id === m.imageId);
              if (!imgData?.imageUrl) return null;

              return (
                <div 
                  key={m.id}
                  className={`absolute inset-0 transition-opacity duration-500 overflow-hidden ${
                    activeMaterial.id === m.id ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <Image
                    src={imgData.imageUrl}
                    alt={m.name}
                    fill
                    className="object-cover transform scale-105 hover:scale-100 transition-transform duration-[2000ms]"
                    data-ai-hint={imgData.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
