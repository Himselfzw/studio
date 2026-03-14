
"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function MaterialSection() {
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const silverMediaRef = useMemoFirebase(() => config?.materialSilverMediaId ? doc(db, "media", config.materialSilverMediaId) : null, [db, config?.materialSilverMediaId]);
  const { data: silverMedia } = useDoc(silverMediaRef);

  const goldPlatedMediaRef = useMemoFirebase(() => config?.materialGoldPlatedMediaId ? doc(db, "media", config.materialGoldPlatedMediaId) : null, [db, config?.materialGoldPlatedMediaId]);
  const { data: goldPlatedMedia } = useDoc(goldPlatedMediaRef);

  const moissaniteMediaRef = useMemoFirebase(() => config?.materialMoissaniteMediaId ? doc(db, "media", config.materialMoissaniteMediaId) : null, [db, config?.materialMoissaniteMediaId]);
  const { data: moissaniteMedia } = useDoc(moissaniteMediaRef);

  const zirconiaMediaRef = useMemoFirebase(() => config?.materialZirconiaMediaId ? doc(db, "media", config.materialZirconiaMediaId) : null, [db, config?.materialZirconiaMediaId]);
  const { data: zirconiaMedia } = useDoc(zirconiaMediaRef);

  const materials = [
    {
      id: 'silver',
      name: 'Sterling Silver 925',
      description: 'High-grade precious metal with a timeless architectural luster and durability.',
      imageUrl: silverMedia?.fileUrl || "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&h=800&auto=format&fit=crop"
    },
    {
      id: 'gold-plated',
      name: 'Gold Plated',
      description: 'A resilient 18K gold layer over silver, offering accessible luxury and lasting brilliance.',
      imageUrl: goldPlatedMedia?.fileUrl || "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&h=800&auto=format&fit=crop"
    },
    {
      id: 'moissanite',
      name: 'Moissanite Diamond',
      description: 'Sustainably brilliant stones with a higher refractive index than traditional diamonds.',
      imageUrl: moissaniteMedia?.fileUrl || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&h=800&auto=format&fit=crop"
    },
    {
      id: 'zirconia',
      name: 'Cubic Zirconia',
      description: 'Lab-sculpted clarity, precision-cut to mirror the geometric perfection of fine diamonds.',
      imageUrl: zirconiaMedia?.fileUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&h=800&auto=format&fit=crop"
    }
  ];

  const [activeMaterial, setActiveMaterial] = useState(materials[0]);

  return (
    <section className="py-24 px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll">
            <span className="text-primary font-headline text-xs uppercase tracking-[0.3em] mb-4 block">Materiality</span>
            <h2 className="font-headline text-4xl md:text-6xl uppercase tracking-tight mb-8">
              The Studio <br/><span className="italic text-muted-foreground">Essence</span>
            </h2>
            
            <div className="flex flex-col gap-6 sm:gap-8">
              {materials.map((m) => (
                <div 
                  key={m.id}
                  onMouseEnter={() => setActiveMaterial(m)}
                  onClick={() => setActiveMaterial(m)}
                  className={`cursor-pointer transition-all duration-300 border-l-2 pl-6 ${
                    activeMaterial.id === m.id ? 'border-primary' : 'border-white/10 opacity-40 hover:opacity-100'
                  }`}
                >
                  <h4 className="font-headline text-base sm:text-lg uppercase mb-2">{m.name}</h4>
                  <p className="font-body text-[11px] sm:text-sm max-w-md leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative aspect-square reveal-on-scroll">
            <div className="absolute -inset-4 border border-white/5 animate-pulse" />
            {materials.map((m) => {
              if (!m.imageUrl) return null;

              return (
                <div 
                  key={m.id}
                  className={`absolute inset-0 transition-opacity duration-700 overflow-hidden ${
                    activeMaterial.id === m.id ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <Image
                    src={m.imageUrl}
                    alt={m.name}
                    fill
                    className="object-cover transform scale-105 transition-transform duration-1000"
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
