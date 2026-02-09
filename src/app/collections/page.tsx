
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
    description: "Subtle circle/diamond outline",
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
    description: "Delicate pendant outline",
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
    description: "Minimalist droplet/stud",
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
    description: "Open circle/chain link",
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

      {/* Header */}
      <section className="pt-40 pb-20 px-8 text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-6 block">The Catalog</span>
          <h1 className="font-headline text-5xl md:text-7xl uppercase tracking-tighter mb-8 leading-tight">
            Curated <br/><span className="italic text-muted-foreground">Series</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            From architectural bands to sculptural necklaces, explore jewellery designed to tell your unique story.
          </p>
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-24">
          {mainCollections.map((collection, index) => {
            const Icon = collection.icon;
            const img = PlaceHolderImages.find(i => i.id === collection.imageId);
            const isEven = index % 2 === 0;

            return (
              <div 
                key={collection.id} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center reveal-on-scroll`}
              >
                {/* Image Section */}
                <div className="w-full lg:w-1/2 aspect-[4/5] relative overflow-hidden bg-card group">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={collection.name} 
                      fill 
                      className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s]"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40" />
                </div>

                {/* Text Section */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3 border border-white/10 rounded-full">
                      <Icon className="w-6 h-6 text-primary stroke-[1px]" />
                    </div>
                    <div>
                      <h2 className="font-headline text-4xl md:text-5xl uppercase tracking-tighter">{collection.name}</h2>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">{collection.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    {collection.subcategories.map((sub) => (
                      <Link 
                        key={sub} 
                        href={`/collections/${collection.id}?filter=${sub.toLowerCase().replace(/ /g, '-')}`}
                        className="group flex justify-between items-center py-3 border-b border-white/5 hover:border-primary transition-colors"
                      >
                        <span className="font-headline text-sm uppercase tracking-widest group-hover:text-primary transition-colors">
                          {sub}
                        </span>
                        <ArrowRight className="w-3 h-3 text-white/20 group-hover:text-primary transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </Link>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link 
                      href={`/collections/${collection.id}`}
                      className="inline-block px-10 py-4 border border-white/20 font-headline text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500"
                    >
                      Explore All {collection.name}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="py-32 px-8 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-8 block">Custom Inquiries</span>
          <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-tight mb-8">
            Can&apos;t find what you&apos;re <span className="italic text-muted-foreground">imagining</span>?
          </h2>
          <p className="font-body text-muted-foreground mb-12 max-w-lg mx-auto">
            Our master artisans specialize in bringing unique visions to life through our bespoke workshop service.
          </p>
          <Link 
            href="/bespoke" 
            className="px-12 py-4 bg-white text-black font-headline text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-500"
          >
            Start a Commission
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-8">Yaso</h3>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2024 Yaso Jewellery Designs & Accessories. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
