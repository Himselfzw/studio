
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

  const featuredQuery = useMemoFirebase(() => query(collection(db, "products"), limit(4)), [db]);
  const { data: products, isLoading } = useCollection(featuredQuery);

  const bespokeImage = PlaceHolderImages.find(img => img.id === 'bespoke-workshop');

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Navigation />
      <HeroVideo />

      <section className="py-12 md:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 md:mb-10 reveal-on-scroll">
          <div className="max-w-xl">
            <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-4 md:mb-5 block">Curated Series</span>
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter leading-tight">
              Retail <br/><span className="italic text-muted-foreground font-light">Excellence</span>
            </h2>
          </div>
          <Link href="/collections" className="mt-6 md:mt-0 font-headline text-[10px] uppercase tracking-[0.3em] border-b border-primary/30 pb-2 hover:border-primary transition-all duration-500">
            Explore Full Boutique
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
             <div className="col-span-full py-12 text-center border border-dashed border-white/5">
                <p className="text-muted-foreground font-body italic text-sm">Our latest collections are being curated.</p>
             </div>
          )}
        </div>
      </section>

      <MaterialSection />

      <section className="py-16 md:py-20 px-4 sm:px-8 bg-[#050505] text-center overflow-hidden border-y border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll px-4">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-6 md:mb-8 block">Philosophy</span>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl uppercase tracking-tighter leading-tight mb-6 md:mb-8 text-white/90">
            "We believe in the beauty of <span className="text-primary italic">curation</span> and the power of <span className="text-primary italic">craft</span>."
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6 md:mb-8">
            Yaso is a Zimbabwean-owned retailer specializing in high-quality jewellery and accessories. Alongside our retail collections, our house-designed pieces are hand-sculpted in Zimbabwe, merging architecture with the art of fine design.
          </p>
          <Link href="/about" className="inline-block px-10 py-4 border border-white/20 font-headline text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
            Learn More About Us
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="reveal-on-scroll order-2 md:order-1">
            <div className="relative aspect-[16/10] overflow-hidden border border-white/10">
              {bespokeImage && (
                <Image 
                  src={bespokeImage.imageUrl}
                  alt="Custom Collections"
                  fill
                  className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                />
              )}
            </div>
          </div>
          <div className="reveal-on-scroll order-1 md:order-2 space-y-5 md:space-y-6">
            <span className="text-primary font-headline text-[10px] uppercase tracking-[0.4em]">Exclusive Design</span>
            <h3 className="font-headline text-3xl md:text-4xl uppercase tracking-tighter">Custom <br/>Collections</h3>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
              For visions that transcend our ready-to-wear retail pieces, we offer a limited range of exclusive custom collections, designed and crafted in our Zimbabwean workshop.
            </p>
            <Link href="/bespoke" className="inline-block font-headline text-[10px] uppercase tracking-[0.3em] text-primary hover:text-white transition-colors border-b border-primary/20 pb-1">
              Explore Our Process
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
