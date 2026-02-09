
"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import Link from "next/link";
import Image from "next/image";
import { Circle, Gem, Droplets, Link as LinkIcon, ArrowRight, Package } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Default icons mapping for dynamic categories
const ICON_MAP: Record<string, any> = {
  "Rings": Circle,
  "Necklaces": Gem,
  "Earrings": Droplets,
  "Bracelets": LinkIcon,
  "Default": Package
};

export default function CollectionsPage() {
  useScrollReveal();
  const db = useFirestore();

  // Fetch all products to derive categories dynamically
  const productsRef = useMemoFirebase(() => collection(db, "products"), [db]);
  const { data: products } = useCollection(productsRef);

  // Group products by category
  const categoriesMap = products?.reduce((acc, product) => {
    const cat = product.category || "Uncategorized";
    if (!acc[cat]) {
      acc[cat] = {
        name: cat,
        id: encodeURIComponent(cat),
        items: [],
        firstImage: product.imageUrl || PlaceHolderImages.find(i => i.id === product.imageId)?.imageUrl
      };
    }
    acc[cat].items.push(product);
    return acc;
  }, {} as Record<string, any>) || {};

  const collections = Object.values(categoriesMap);

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-48 pb-32 px-8 text-center">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-6 block">The Catalog</span>
          <h1 className="font-headline text-5xl md:text-8xl uppercase tracking-tighter mb-8 leading-[0.85]">
            Curated <br/><span className="italic text-muted-foreground font-light">Series</span>
          </h1>
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto mt-12" />
        </div>
      </section>

      <section className="pb-32 px-8 max-w-7xl mx-auto">
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-32">
            {collections.map((collection: any) => {
              const Icon = ICON_MAP[collection.name] || ICON_MAP.Default;
              const displayImg = collection.firstImage || "https://picsum.photos/seed/cat/600/600";

              return (
                <div key={collection.id} className="reveal-on-scroll group flex flex-col items-center">
                  <div className="relative aspect-square w-full max-w-xs mb-12 overflow-hidden bg-[#0a0a0a] border border-white/5 p-6">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image 
                        src={displayImg} 
                        alt={collection.name} 
                        fill 
                        className="object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-50 transition-all duration-[2s] ease-out"
                      />
                    </div>
                    <div className="absolute top-6 right-6 text-white/5 group-hover:text-primary/20 transition-colors duration-700">
                      <Icon className="w-10 h-10 stroke-[0.5px]" />
                    </div>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="mb-6">
                      <h2 className="font-headline text-2xl md:text-3xl uppercase tracking-tight mb-2 group-hover:text-primary transition-colors duration-500">
                        {collection.name}
                      </h2>
                      <p className="font-body text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
                        {collection.items.length} PIECES
                      </p>
                    </div>

                    <div className="w-full max-w-[200px]">
                      <Link 
                        href={`/collections/${collection.id}`}
                        className="flex justify-between items-center py-3 border-b border-white/5 hover:border-primary/30 transition-colors group/link"
                      >
                        <span className="font-headline text-[9px] uppercase tracking-widest text-muted-foreground group-hover/link:text-foreground transition-colors">
                          Enter Gallery
                        </span>
                        <ArrowRight className="w-3 h-3 text-white/10 group-hover/link:text-primary transition-colors" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-40 text-center border border-dashed border-white/10">
            <p className="text-muted-foreground font-body italic text-sm">The catalog is currently being indexed.</p>
          </div>
        )}
      </section>

      <section className="py-40 px-8 bg-[#030303] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter mb-12 leading-tight">
            Infinite <span className="italic text-muted-foreground font-light">Possibilities</span>
          </h2>
          <p className="font-body text-muted-foreground mb-16 max-w-lg mx-auto leading-relaxed text-sm">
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

      <Footer />
    </main>
  );
}
