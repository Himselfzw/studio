
"use client";

import { Navigation } from "@/components/navigation";
import { HeroVideo } from "@/components/hero-video";
import { ProductCard } from "@/components/product-card";
import { MaterialSection } from "@/components/material-section";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  useScrollReveal();

  const products = [
    {
      id: "ring-1",
      name: "The Arc Ring",
      price: "$2,400",
      category: "Rings",
      imageId: "product-ring-1"
    },
    {
      id: "necklace-1",
      name: "Sapphire Drop",
      price: "$4,800",
      category: "Necklaces",
      imageId: "product-necklace-1"
    },
    {
      id: "earrings-1",
      name: "Emerald Studs",
      price: "$3,100",
      category: "Earrings",
      imageId: "product-earrings-1"
    }
  ];

  const bespokeImage = PlaceHolderImages.find(img => img.id === 'bespoke-workshop');
  const solarisRing = PlaceHolderImages.find(img => img.id === 'product-ring-2');

  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <HeroVideo />

      {/* Featured Bento Grid */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 reveal-on-scroll">
          <div>
            <span className="text-primary font-headline text-xs uppercase tracking-tight mb-4 block">Curated</span>
            <h2 className="font-headline text-4xl md:text-5xl uppercase tracking-tight">The Sculptural <br/>Series</h2>
          </div>
          <Link href="/collections" className="font-headline text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-primary transition-colors">
            View All Pieces
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 reveal-on-scroll h-full">
            {(() => {
              const img = PlaceHolderImages.find(i => i.id === products[0].imageId);
              if (!img) return null;
              return (
                <ProductCard 
                  {...products[0]} 
                  imageUrl={img.imageUrl}
                  imageHint={img.imageHint}
                />
              );
            })()}
          </div>
          
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="reveal-on-scroll flex-1">
              {(() => {
                const img = PlaceHolderImages.find(i => i.id === products[1].imageId);
                if (!img) return null;
                return (
                  <ProductCard 
                    {...products[1]} 
                    imageUrl={img.imageUrl}
                    imageHint={img.imageHint}
                  />
                );
              })()}
            </div>
            <div className="reveal-on-scroll flex-1">
              {(() => {
                const img = PlaceHolderImages.find(i => i.id === products[2].imageId);
                if (!img) return null;
                return (
                  <ProductCard 
                    {...products[2]} 
                    imageUrl={img.imageUrl}
                    imageHint={img.imageHint}
                  />
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      <MaterialSection />

      {/* Philosophy Section */}
      <section className="py-32 px-8 bg-[#050505] text-center overflow-hidden">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-accent font-headline text-xs uppercase tracking-[0.4em] mb-12 block">Philosophy</span>
          <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter leading-tight mb-16 text-white/90">
            "Design is not just what it looks like and feels like. Design is how it <span className="text-primary italic">endures</span>."
          </h2>
          <p className="font-body text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-16">
            Yaso was founded on the belief that jewellery should be as enduring as the moments it commemorates. 
            Every piece is hand-sculpted in our studio, blending geometric precision with organic fluidity.
          </p>
          <Link href="/about" className="inline-block px-12 py-4 border border-white/20 font-headline text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
            Our Story
          </Link>
        </div>
      </section>

      {/* Second Bento Row - Gallery Style */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 aspect-video bg-card overflow-hidden reveal-on-scroll relative">
            <div className="p-12 h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent relative z-10">
              <h4 className="font-headline text-2xl uppercase mb-2">Bespoke Design</h4>
              <p className="font-body text-sm text-muted-foreground max-w-xs mb-6">Create a piece that is uniquely yours. From sketch to final polish.</p>
              <Link href="/bespoke" className="w-fit text-primary font-headline text-xs uppercase tracking-widest hover-underline">Inquire</Link>
            </div>
            {bespokeImage && (
              <Image 
                src={bespokeImage.imageUrl}
                alt={bespokeImage.description}
                fill
                className="object-cover opacity-30 absolute inset-0"
                data-ai-hint={bespokeImage.imageHint}
              />
            )}
          </div>
          <div className="reveal-on-scroll">
            {solarisRing && (
              <ProductCard 
                id="ring-2"
                name="Solaris Band"
                category="Rings"
                price="$1,900"
                imageUrl={solarisRing.imageUrl}
                imageHint={solarisRing.imageHint}
              />
            )}
          </div>
          <div className="reveal-on-scroll">
            <div className="bg-primary/10 p-8 h-full flex flex-col justify-center items-center border border-primary/20">
              <span className="font-headline text-6xl text-primary opacity-20 mb-4">∞</span>
              <h4 className="font-headline text-lg uppercase mb-2">Lifetime Care</h4>
              <p className="font-body text-xs text-center text-muted-foreground">Complimentary resizing and cleaning for life.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
