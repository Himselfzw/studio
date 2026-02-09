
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
    <Link href={`/product/${id}`} className="group block w-full reveal-on-scroll">
      <div className="aspect-[4/5] overflow-hidden relative mb-6 bg-[#0a0a0a] border border-white/5">
        {isLoading && <Skeleton className="absolute inset-0 z-10 w-full h-full" />}
        <Image
          src={imageUrl || "https://picsum.photos/seed/product/600/750"}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-80"
          onLoad={() => setIsLoading(false)}
          data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="flex flex-col gap-2 px-1">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-[0.3em] text-primary font-headline">{category}</span>
            <h3 className="font-headline text-sm uppercase tracking-tight group-hover:text-primary transition-colors duration-300">{name}</h3>
          </div>
          <span className="font-body text-xs text-muted-foreground mt-1">{price}</span>
        </div>
      </div>
    </Link>
  );
}
