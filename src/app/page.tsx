"use client";

import { Navigation } from "@/components/navigation";
import { HeroVideo } from "@/components/hero-video";
import { ProductCard } from "@/components/product-card";
import { MaterialSection } from "@/components/material-section";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  useScrollReveal();
  const db = useFirestore();

  // Fetch featured products from the real catalog
  const featuredQuery = useMemoFirebase(() => query(collection(db, "products"), limit(4)), [db]);
  const { data: products, isLoading } = useCollection(featuredQuery);

  const bespokeImage = PlaceHolderImages.find(img => img.id === 'bespoke-workshop');

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Navigation />
      <HeroVideo />

      {/* Featured Series - Refined Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 md:mb-16 reveal-on-scroll">
          <div className="max-w-xl">
            <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-4 md:mb-6 block">Featured Series</span>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter leading-tight">
              Architectural <br/><span className="italic text-muted-foreground font-light">Elegance</span>
            </h2>
          </div>
          <Link href="/collections" className="mt-8 md:mt-0 font-headline text-[10px] uppercase tracking-[0.3em] border-b border-primary/30 pb-2 hover:border-primary transition-all duration-500">
            Explore Full Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))
          ) : (
            products?.map((product) => {
              const libImg = PlaceHolderImages.find(i => i.id === product.imageId);
              return (
                <div key={product.id} className="reveal-on-scroll">
                  <ProductCard 
                    id={product.id}
                    name={product.name}
                    price={`$${product.price?.toLocaleString()}`}
                    category={product.category}
                    imageUrl={product.imageUrl || libImg?.imageUrl || "https://picsum.photos/seed/product/600/750"}
                    imageHint={libImg?.imageHint || "luxury jewellery"}
                  />
                </div>
              );
            })
          )}
          {(!products || products.length === 0) && !isLoading && (
             <div className="col-span-full py-16 text-center border border-dashed border-white/5">
                <p className="text-muted-foreground font-body italic text-sm">The curated series is being prepared.</p>
             </div>
          )}
        </div>
      </section>

      <MaterialSection />

      {/* Philosophy Section */}
      <section className="py-20 md:py-32 px-4 sm:px-8 bg-[#050505] text-center overflow-hidden border-y border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll px-4">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-8 md:mb-10 block">Philosophy</span>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl uppercase tracking-tighter leading-tight mb-8 md:mb-12 text-white/90">
            "Design is not just what it looks like and feels like. Design is how it <span className="text-primary italic">endures</span>."
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8 md:mb-12">
            Yaso was founded on the belief that jewellery should be as enduring as the moments it commemorates. Hand-sculpted in Zimbabwe, our pieces merge architecture with fine art.
          </p>
          <Link href="/about" className="inline-block px-10 py-4 border border-white/20 font-headline text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
            Discover Our Story
          </Link>
        </div>
      </section>

      {/* Workshop Call to Action */}
      <section className="py-16 md:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="reveal-on-scroll order-2 md:order-1">
            <div className="relative aspect-[16/10] overflow-hidden border border-white/10">
              {bespokeImage && (
                <Image 
                  src={bespokeImage.imageUrl}
                  alt="Bespoke Workshop"
                  fill
                  className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                />
              )}
            </div>
          </div>
          <div className="reveal-on-scroll order-1 md:order-2 space-y-6 md:space-y-8">
            <span className="text-primary font-headline text-[10px] uppercase tracking-[0.4em]">The Workshop</span>
            <h3 className="font-headline text-3xl md:text-4xl uppercase tracking-tighter">Bespoke <br/>Commissioning</h3>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
              For visions that transcend our curated collections, our master artisans in Zimbabwe are available for private bespoke commissions.
            </p>
            <Link href="/bespoke" className="inline-block font-headline text-[10px] uppercase tracking-[0.3em] text-primary hover:text-white transition-colors border-b border-primary/20 pb-1">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
