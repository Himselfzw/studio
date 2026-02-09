"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  imageUrl: string;
  imageHint: string;
}

export function ProductCard({ id, name, price, category, imageUrl, imageHint }: ProductCardProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Extract numeric price from string "$1,200"
    const numericPrice = parseFloat(price.replace(/[^0-9.-]+/g, ""));
    
    addToCart({
      id,
      name,
      price: numericPrice,
      imageUrl
    });
    
    toast({
      title: "Quick Addition",
      description: `${name} has been added to your curated list.`,
    });
  };

  return (
    <div className="group block w-full reveal-on-scroll">
      <div className="relative mb-4 bg-[#0a0a0a] border border-white/5 p-4 overflow-hidden">
        <Link href={`/product/${id}`} className="block aspect-square relative overflow-hidden">
          {isImageLoading && <Skeleton className="absolute inset-0 z-10 w-full h-full" />}
          <Image
            src={imageUrl || "https://picsum.photos/seed/product/600/600"}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-all duration-1000 ease-out group-hover:scale-105 group-hover:opacity-40"
            onLoad={() => setIsImageLoading(false)}
            data-ai-hint={imageHint}
          />
        </Link>
        
        {/* Quick Add Overlay Button */}
        <button 
          onClick={handleQuickAdd}
          className="absolute bottom-6 right-6 z-20 bg-white text-black p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-primary hover:text-white"
          aria-label="Quick Add"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <Link href={`/product/${id}`} className="flex flex-col gap-1 px-1">
        <span className="text-[8px] uppercase tracking-[0.4em] text-primary font-headline">{category}</span>
        <div className="flex justify-between items-start">
          <h3 className="font-headline text-[11px] uppercase tracking-widest group-hover:text-primary transition-colors duration-300">{name}</h3>
          <span className="font-body text-[10px] text-muted-foreground">{price}</span>
        </div>
      </Link>
    </div>
  );
}
