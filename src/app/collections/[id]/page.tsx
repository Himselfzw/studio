
"use client";

import { Navigation } from "@/components/navigation";
import { ProductCard } from "@/components/product-card";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { useParams } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage() {
  const { id } = useParams();
  const db = useFirestore();

  // Standardize category name for query
  const categoryName = (id as string).charAt(0).toUpperCase() + (id as string).slice(1).toLowerCase();

  const productsQuery = useMemoFirebase(() => {
    return query(collection(db, "products"), where("category", "==", categoryName));
  }, [db, categoryName]);

  const { data: products, isLoading } = useCollection(productsQuery);

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-40 pb-20 px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <Link href="/collections" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-primary mb-8 hover:text-white transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back to Catalog
          </Link>
          <h1 className="font-headline text-6xl md:text-8xl uppercase tracking-tighter leading-none mb-6">
            {categoryName}<span className="text-primary">.</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl">
            A curated selection of architectural {categoryName.toLowerCase()}, hand-sculpted in our London studio.
          </p>
        </div>
      </section>

      <section className="py-24 px-8 max-w-7xl mx-auto">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <Skeleton key={i} className="aspect-[4/5] w-full" />)}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const img = PlaceHolderImages.find(i => i.id === product.imageId);
              return (
                <ProductCard 
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  category={product.category}
                  price={`$${product.price?.toLocaleString()}`}
                  imageUrl={img?.imageUrl || "https://picsum.photos/seed/product/800/1000"}
                  imageHint={img?.imageHint || "luxury jewellery"}
                />
              );
            })}
          </div>
        ) : (
          <div className="py-32 text-center border border-dashed border-white/10">
            <p className="text-muted-foreground font-body italic">The {categoryName.toLowerCase()} series is currently undergoing curation.</p>
          </div>
        )}
      </section>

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
