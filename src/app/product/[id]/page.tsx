"use client";

import { useDoc, useMemoFirebase, useFirestore, useCollection } from "@/firebase";
import { doc, collection, query, where, limit } from "firebase/firestore";
import { useParams } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag, ChevronRight, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCart } from "@/context/cart-context";
import { toast } from "@/hooks/use-toast";

export default function ProductDetailPage() {
  useScrollReveal();
  const { id } = useParams();
  const db = useFirestore();
  const { addToCart } = useCart();

  const productRef = useMemoFirebase(() => doc(db, "products", id as string), [db, id]);
  const { data: product, isLoading } = useDoc(productRef);

  // Related products query
  const relatedQuery = useMemoFirebase(() => {
    if (!product?.category) return null;
    return query(
      collection(db, "products"),
      where("category", "==", product.category),
      limit(5)
    );
  }, [db, product?.category]);
  
  const { data: relatedProducts, isLoading: isRelatedLoading } = useCollection(relatedQuery);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black">
        <Navigation />
        <div className="pt-32 px-4 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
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
        <div className="text-center space-y-4 px-4">
          <h1 className="font-headline text-2xl uppercase">Piece Not Found</h1>
          <Link href="/collections" className="text-primary uppercase tracking-widest text-xs">Return to Collections</Link>
        </div>
      </main>
    );
  }

  const libImage = PlaceHolderImages.find(i => i.id === product.imageId);
  const displayImageUrl = product.imageUrl || libImage?.imageUrl || "https://picsum.photos/seed/product/600/600";

  const handleAddToCollection = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: displayImageUrl
    });
    toast({
      title: "Added to Selection",
      description: `${product.name} is now in your curated list.`
    });
  };

  const filteredRelated = relatedProducts?.filter(p => p.id !== product.id).slice(0, 4) || [];

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <nav className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-widest text-muted-foreground mb-8 sm:mb-16 reveal-on-scroll">
          <Link href="/collections" className="hover:text-primary transition-colors">Catalog</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link href={`/collections/${encodeURIComponent(product.category)}`} className="hover:text-white transition-colors truncate max-w-[100px] sm:max-w-none">{product.category}</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-white truncate max-w-[150px] sm:max-w-none">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 items-start">
          <div className="lg:col-span-6 reveal-on-scroll">
            <div className="aspect-square relative bg-[#0a0a0a] border border-white/5 overflow-hidden p-6 sm:p-12">
              <div className="relative w-full h-full">
                <Image 
                  src={displayImageUrl} 
                  alt={product.name} 
                  fill 
                  className="object-cover opacity-90"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8 sm:space-y-12 reveal-on-scroll">
            <div className="space-y-3 sm:space-y-4">
              <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] block">{product.category}</span>
              <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tighter leading-none">{product.name}</h1>
              <p className="font-body text-xl sm:text-2xl text-white/60 tracking-tight">${product.price?.toLocaleString()}</p>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-md">
                {product.description || "A masterfully crafted piece from our signature series, blending architectural precision with the timeless brilliance of hand-selected materials."}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 sm:pt-6">
                <Button 
                  onClick={handleAddToCollection}
                  className="h-14 flex-1 bg-white text-black hover:bg-primary hover:text-white rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" /> Add to Collection
                </Button>
                <Link href="/contact" className="flex-1">
                  <Button variant="outline" className="w-full h-14 border-white/10 text-white rounded-none font-headline text-[10px] uppercase tracking-[0.4em] hover:bg-white/5">
                    Private Inquiry
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-8 sm:pt-12 border-t border-white/5">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Truck className="w-3 h-3" />
                  <span className="font-headline text-[9px] uppercase tracking-widest">Global Shipping</span>
                </div>
                <p className="text-[9px] text-muted-foreground leading-relaxed">Secure, insured delivery worldwide.</p>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <ShieldCheck className="w-3 h-3" />
                  <span className="font-headline text-[9px] uppercase tracking-widest">Studio Warranty</span>
                </div>
                <p className="text-[9px] text-muted-foreground leading-relaxed">Lifetime care and inspection.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-16 sm:py-24 px-4 sm:px-8 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 sm:mb-16 reveal-on-scroll gap-6">
            <div className="space-y-2">
              <span className="text-primary font-headline text-[8px] uppercase tracking-[0.5em]">Curated Suggestion</span>
              <h2 className="font-headline text-2xl sm:text-3xl uppercase tracking-tight">Similar <span className="italic text-muted-foreground">Pieces</span></h2>
            </div>
            <Link href={`/collections/${encodeURIComponent(product.category)}`} className="text-[10px] uppercase tracking-widest font-headline flex items-center gap-2 hover:text-primary transition-colors">
              View All Series <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {isRelatedLoading ? (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="aspect-square w-full" />)
            ) : filteredRelated.length > 0 ? (
              filteredRelated.map((p) => {
                const pImg = PlaceHolderImages.find(i => i.id === p.imageId);
                return (
                  <ProductCard 
                    key={p.id}
                    id={p.id}
                    name={p.name}
                    category={p.category}
                    price={`$${p.price?.toLocaleString()}`}
                    imageUrl={p.imageUrl || pImg?.imageUrl || "https://picsum.photos/seed/rel/600/600"}
                    imageHint={pImg?.imageHint || "luxury jewellery"}
                  />
                )
              })
            ) : (
              <p className="col-span-full text-[10px] uppercase tracking-widest text-muted-foreground italic text-center py-12">
                No similar pieces currently indexed.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}