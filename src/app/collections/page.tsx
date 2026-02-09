
"use client";

import { Navigation } from "@/components/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CollectionsPage() {
  useScrollReveal();

  const aestheticCollections = [
    { id: 'solitaire', name: 'Solitaire', description: 'Minimal single-stone pieces', imageId: 'coll-solitaire', span: 'md:col-span-4' },
    { id: 'geometric', name: 'Geometric', description: 'Bold angles, clean lines', imageId: 'coll-geometric', span: 'md:col-span-8' },
    { id: 'organic', name: 'Organic', description: 'Nature-inspired, fluid forms', imageId: 'coll-organic', span: 'md:col-span-7' },
    { id: 'architectural', name: 'Architectural', description: 'Structural designs', imageId: 'coll-architectural', span: 'md:col-span-5' },
    { id: 'heirloom', name: 'Heirloom', description: 'Timeless legacy pieces', imageId: 'coll-heirloom', span: 'md:col-span-12' },
  ];

  const materialFocused = [
    { name: '18K Gold', type: 'Yellow, White, Rose', imageId: 'material-gold' },
    { name: 'Platinum', type: 'Pinnacle luxury', imageId: 'mat-platinum' },
    { name: 'Diamond Essentials', type: 'Stones of light', imageId: 'material-diamond' },
    { name: 'Colored Gemstones', type: 'Sapphire, Emerald, Ruby', imageId: 'material-sapphire' },
    { name: 'Pearl Modern', type: 'Baroque & South Sea', imageId: 'mat-pearl' },
  ];

  const occasions = [
    { name: 'Everyday Luxe', description: 'Elevated basics', imageId: 'product-ring-2' },
    { name: 'Statement Makers', description: 'Bold special pieces', imageId: 'occ-statement' },
    { name: 'Bridal', description: 'Eternity begins here', imageId: 'occ-bridal' },
    { name: 'Gifts', description: 'Curated treasures', imageId: 'bespoke-workshop' },
    { name: 'Stackables', description: 'Designed to layer', imageId: 'occ-stackable' },
  ];

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      {/* Header */}
      <section className="pt-40 pb-20 px-8 text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-6 block">The Catalog</span>
          <h1 className="font-headline text-5xl md:text-7xl uppercase tracking-tighter mb-8">
            Curated <br/><span className="italic text-muted-foreground">Collections</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            From minimal solitaires to architectural statements, explore jewellery designed to endure generations.
          </p>
        </div>
      </section>

      {/* Aesthetic Collections - Bento Grid */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 reveal-on-scroll">
          <div>
            <h2 className="font-headline text-2xl uppercase tracking-widest">Aesthetic Series</h2>
            <p className="font-body text-xs text-muted-foreground mt-2">The core philosophies of Yaso design.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {aestheticCollections.map((coll) => {
            const img = PlaceHolderImages.find(i => i.id === coll.imageId);
            return (
              <Link 
                key={coll.id}
                href={`/collections/${coll.id}`}
                className={`group relative overflow-hidden bg-card ${coll.span} aspect-[16/9] md:aspect-auto md:min-h-[400px] reveal-on-scroll`}
              >
                {img && (
                  <Image 
                    src={img.imageUrl}
                    alt={img.description}
                    fill
                    className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700"
                    data-ai-hint={img.imageHint}
                  />
                )}
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent">
                  <h3 className="font-headline text-2xl uppercase tracking-tight mb-1">{coll.name}</h3>
                  <p className="font-body text-xs text-muted-foreground mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {coll.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-headline text-[10px] uppercase tracking-widest overflow-hidden h-4">
                    <span className="transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">Explore Collection</span>
                    <ArrowRight className="w-3 h-3 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Material-Focused */}
      <section className="py-24 px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 reveal-on-scroll">
            <h2 className="font-headline text-2xl uppercase tracking-widest">Material Foundations</h2>
            <p className="font-body text-xs text-muted-foreground mt-2">Crafted from the earth&apos;s most precious elements.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {materialFocused.map((mat) => {
              const img = PlaceHolderImages.find(i => i.id === mat.imageId);
              return (
                <div key={mat.name} className="group cursor-pointer reveal-on-scroll">
                  <div className="aspect-square relative overflow-hidden mb-4 border border-white/5">
                    {img && (
                      <Image 
                        src={img.imageUrl}
                        alt={mat.name}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                  </div>
                  <h4 className="font-headline text-xs uppercase tracking-widest mb-1 group-hover:text-primary transition-colors">{mat.name}</h4>
                  <p className="font-body text-[10px] text-muted-foreground">{mat.type}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Occasions & Wearability */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="md:w-1/3 reveal-on-scroll">
            <h2 className="font-headline text-3xl uppercase tracking-tight mb-6">Designed <br/>for <span className="italic">Life</span></h2>
            <p className="font-body text-muted-foreground text-sm leading-relaxed mb-8">
              Whether it&apos;s a quiet morning ritual or a grand evening celebration, our pieces are curated for the way you live.
            </p>
            <Link href="/bespoke" className="font-headline text-[10px] uppercase tracking-widest border border-white/20 px-8 py-3 hover:bg-white hover:text-black transition-all">
              Bespoke Inquiries
            </Link>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {occasions.map((occ) => {
              const img = PlaceHolderImages.find(i => i.id === occ.imageId);
              return (
                <div key={occ.name} className="group relative aspect-[4/5] overflow-hidden bg-card reveal-on-scroll">
                   {img && (
                    <Image 
                      src={img.imageUrl}
                      alt={occ.name}
                      fill
                      className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                    <h4 className="font-headline text-sm uppercase tracking-widest">{occ.name}</h4>
                    <p className="font-body text-[10px] text-white/60 mt-1">{occ.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer (Simplified for brevity as in page.tsx) */}
      <footer className="py-24 px-8 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-8">Yaso</h3>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2024 Yaso Jewellery Designs & Accessories.
          </p>
        </div>
      </footer>
    </main>
  );
}
