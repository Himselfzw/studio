
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  imageUrl: string;
  imageHint: string;
}

export function ProductCard({ id, name, price, category, imageUrl, imageHint }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Link href={`/product/${id}`} className="group relative block w-full overflow-hidden reveal-on-scroll bg-card p-4">
      <div className="aspect-[4/5] overflow-hidden relative mb-4">
        {isLoading && <Skeleton className="absolute inset-0 z-10 w-full h-full" />}
        <Image
          src={imageUrl || "https://picsum.photos/seed/product/800/1000"}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          onLoad={() => setIsLoading(false)}
          data-ai-hint={imageHint}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-headline">{category}</span>
        <div className="flex justify-between items-baseline">
          <h3 className="font-headline text-sm uppercase tracking-tight group-hover:text-primary transition-colors">{name}</h3>
          <span className="font-body text-xs text-muted-foreground">{price}</span>
        </div>
      </div>
      
      {/* Quick Buy Overlay */}
      <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black">
          <span className="text-xl leading-none">+</span>
        </div>
      </div>
    </Link>
  );
}
