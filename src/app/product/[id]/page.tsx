
"use client";

import { useDoc, useMemoFirebase, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { useParams } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const db = useFirestore();
  const productRef = useMemoFirebase(() => doc(db, "products", id as string), [db, id]);
  const { data: product, isLoading } = useDoc(productRef);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black">
        <Navigation />
        <div className="pt-32 px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Navigation />
        <div className="text-center space-y-4">
          <h1 className="font-headline text-2xl uppercase">Piece Not Found</h1>
          <Link href="/collections" className="text-primary uppercase tracking-widest text-xs">Return to Collections</Link>
        </div>
      </main>
    );
  }

  const img = PlaceHolderImages.find(i => i.id === product.imageId);

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground mb-12">
          <Link href="/collections" className="hover:text-primary transition-colors">Catalog</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/collections/${product.category.toLowerCase()}`} className="hover:text-white transition-colors">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/5] relative bg-card border border-white/5 overflow-hidden">
              {img && (
                <Image 
                  src={img.imageUrl} 
                  alt={product.name} 
                  fill 
                  className="object-cover"
                  priority
                />
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 space-y-12 lg:sticky lg:top-32">
            <div>
              <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-4 block">{product.category}</span>
              <h1 className="font-headline text-4xl md:text-5xl uppercase tracking-tighter mb-4 leading-none">{product.name}</h1>
              <p className="font-body text-2xl text-white/90">${product.price?.toLocaleString()}</p>
            </div>

            <div className="space-y-6">
              <p className="font-body text-muted-foreground leading-relaxed">
                {product.description || "A masterfully crafted piece from our signature series, blending architectural precision with the timeless brilliance of hand-selected materials."}
              </p>
              
              <div className="flex flex-col gap-4 pt-6">
                <Button className="h-14 bg-white text-black hover:bg-primary hover:text-white rounded-none font-headline text-xs uppercase tracking-[0.3em] transition-all">
                  <ShoppingBag className="w-4 h-4 mr-2" /> Add to Collection
                </Button>
                <Button variant="outline" className="h-14 border-white/10 text-white rounded-none font-headline text-xs uppercase tracking-[0.3em] hover:bg-white/5">
                  Bespoke Adjustment
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-12 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Truck className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Global Shipping</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">Secure, insured delivery worldwide within 7-14 business days.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Lifetime Warranty</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">Complimentary professional cleaning and stone inspection for life.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="py-24 px-8 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-8">Yaso</h3>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2024 Yaso Jewellery Designs & Accessories. Studio London.
          </p>
        </div>
      </footer>
    </main>
  );
}
