
"use client";

import { Navigation } from "@/components/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import Image from "next/image";
import { Circle, Gem, Droplets, Link as LinkIcon, ArrowRight } from "lucide-react";

const mainCollections = [
  {
    id: "rings",
    name: "RINGS",
    icon: Circle,
    description: "Architectural bands and solitaire signatures.",
    imageId: "cat-rings",
    subcategories: [
      "Engagement Rings",
      "Wedding Bands",
      "Statement Rings",
      "Signet Rings",
      "Stackable Rings"
    ]
  },
  {
    id: "necklaces",
    name: "NECKLACES",
    icon: Gem,
    description: "Sculptural pendants and refined chains.",
    imageId: "cat-necklaces",
    subcategories: [
      "Pendants",
      "Chains",
      "Chokers",
      "Lariats",
      "Statement Necklaces",
      "Pearl Strands"
    ]
  },
  {
    id: "earrings",
    name: "EARRINGS",
    icon: Droplets,
    description: "Minimalist studs and dimensional drops.",
    imageId: "cat-earrings",
    subcategories: [
      "Studs",
      "Hoops",
      "Drop & Dangle",
      "Huggies",
      "Threader Earrings",
      "Ear Cuffs & Climbers"
    ]
  },
  {
    id: "bracelets",
    name: "BRACELETS",
    icon: LinkIcon,
    description: "Fluid links and structural cuffs.",
    imageId: "cat-bracelets",
    subcategories: [
      "Bangles",
      "Cuffs",
      "Chain Bracelets",
      "Tennis Bracelets",
      "Charm Bracelets",
      "Beaded Bracelets"
    ]
  }
];

export default function CollectionsPage() {
  useScrollReveal();

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      {/* Hero Header */}
      <section className="pt-48 pb-32 px-8 text-center">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-6 block">The Catalog</span>
          <h1 className="font-headline text-5xl md:text-8xl uppercase tracking-tighter mb-8 leading-[0.85]">
            Curated <br/><span className="italic text-muted-foreground font-light">Series</span>
          </h1>
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto mt-12" />
        </div>
      </section>

      {/* Collections Grid */}
      <section className="pb-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
          {mainCollections.map((collection) => {
            const Icon = collection.icon;
            const img = PlaceHolderImages.find(i => i.id === collection.imageId);

            return (
              <div key={collection.id} className="reveal-on-scroll group flex flex-col">
                {/* Image Container - Smaller & Aesthetic Frame */}
                <div className="relative aspect-[3/4] w-full max-w-md mx-auto mb-12 overflow-hidden bg-[#0a0a0a] border border-white/5 p-4">
                  <div className="relative w-full h-full overflow-hidden">
                    {img && (
                      <Image 
                        src={img.imageUrl} 
                        alt={collection.name} 
                        fill 
                        className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-60 transition-all duration-[2s] ease-out"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute top-8 right-8 text-white/10 group-hover:text-primary/20 transition-colors duration-700">
                    <Icon className="w-12 h-12 stroke-[0.5px]" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-8">
                    <h2 className="font-headline text-3xl md:text-4xl uppercase tracking-tighter mb-2 group-hover:text-primary transition-colors duration-500">
                      {collection.name}
                    </h2>
                    <p className="font-body text-xs text-muted-foreground uppercase tracking-[0.2em]">
                      {collection.description}
                    </p>
                  </div>

                  <div className="w-full max-w-xs space-y-1">
                    {collection.subcategories.slice(0, 3).map((sub) => (
                      <Link 
                        key={sub} 
                        href={`/collections/${collection.id}`}
                        className="flex justify-between items-center py-3 border-b border-white/5 hover:border-primary/30 transition-colors group/link"
                      >
                        <span className="font-headline text-[10px] uppercase tracking-widest text-muted-foreground group-hover/link:text-foreground transition-colors">
                          {sub}
                        </span>
                        <ArrowRight className="w-3 h-3 text-white/10 group-hover/link:text-primary transition-colors" />
                      </Link>
                    ))}
                    <Link 
                      href={`/collections/${collection.id}`}
                      className="inline-block mt-8 font-headline text-[9px] uppercase tracking-[0.4em] text-primary hover:text-white transition-colors border-b border-primary/20 pb-1"
                    >
                      View Full Series
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bespoke CTA Section */}
      <section className="py-40 px-8 bg-[#030303] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter mb-12 leading-tight">
            Infinite <span className="italic text-muted-foreground font-light">Possibilities</span>
          </h2>
          <p className="font-body text-muted-foreground mb-16 max-w-lg mx-auto leading-relaxed">
            For visions that transcend our curated collections, our master artisans are available for private bespoke commissions.
          </p>
          <Link 
            href="/bespoke" 
            className="px-16 py-5 bg-white text-black font-headline text-[10px] uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all duration-700 inline-block"
          >
            Enter Workshop
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-white/5 text-center bg-black">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-8">Yaso</h3>
          <p className="font-body text-[9px] uppercase tracking-[0.4em] text-muted-foreground">
            © 2024 Yaso Jewellery Designs & Accessories. Studio London.
          </p>
        </div>
      </footer>
    </main>
  );
}
