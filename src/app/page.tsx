"use client";

import { Navigation } from "@/components/navigation";
import { HeroVideo } from "@/components/hero-video";
import { ProductCard } from "@/components/product-card";
import { MaterialSection } from "@/components/material-section";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, limit, orderBy } from "firebase/firestore";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, ArrowRight } from "lucide-react";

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

      {/* Studio Journal Improvement */}
      <section className="py-20 px-8 bg-[#030303] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 reveal-on-scroll">
            <div className="space-y-2">
              <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] block">The Record</span>
              <h2 className="font-headline text-3xl uppercase tracking-tighter">Studio <span className="italic text-muted-foreground">Journal</span></h2>
            </div>
            <p className="hidden md:block text-[9px] uppercase tracking-widest text-muted-foreground max-w-[200px]">Occasional updates from our Zimbabwean workshop.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                date: "OCT 2025", 
                title: "Refining the Arch Series", 
                excerpt: "A deep dive into the architectural sketches that inspired our latest rings.",
                image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600&h=400&auto=format&fit=crop"
              },
              { 
                date: "SEP 2025", 
                title: "The Ethics of Gold", 
                excerpt: "How we source recycled 18K gold from Zimbabwean artisans.",
                image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=600&h=400&auto=format&fit=crop"
              },
              { 
                date: "AUG 2025", 
                title: "Bespoke Spotlight", 
                excerpt: "A look at a private commission blending royal sapphires with modern lines.",
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&h=400&auto=format&fit=crop"
              }
            ].map((entry, idx) => (
              <div key={idx} className="reveal-on-scroll group cursor-pointer">
                <div className="aspect-[3/2] relative overflow-hidden mb-6 border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image src={entry.image} alt={entry.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                </div>
                <div className="flex items-center gap-3 text-primary text-[9px] uppercase tracking-widest mb-3">
                  <Calendar className="w-3 h-3" />
                  <span>{entry.date}</span>
                </div>
                <h3 className="font-headline text-lg uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{entry.title}</h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed mb-4">{entry.excerpt}</p>
                <div className="inline-flex items-center text-[9px] uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                  Read Record <ArrowRight className="ml-2 w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
