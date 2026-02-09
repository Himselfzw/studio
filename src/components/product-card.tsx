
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
      <div className="aspect-square overflow-hidden relative mb-4 bg-[#0a0a0a] border border-white/5 p-4">
        <div className="relative w-full h-full overflow-hidden">
          {isLoading && <Skeleton className="absolute inset-0 z-10 w-full h-full" />}
          <Image
            src={imageUrl || "https://picsum.photos/seed/product/600/600"}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:opacity-60"
            onLoad={() => setIsLoading(false)}
            data-ai-hint={imageHint}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="flex flex-col gap-1 px-1">
        <span className="text-[8px] uppercase tracking-[0.4em] text-primary font-headline">{category}</span>
        <div className="flex justify-between items-start">
          <h3 className="font-headline text-[11px] uppercase tracking-widest group-hover:text-primary transition-colors duration-300">{name}</h3>
          <span className="font-body text-[10px] text-muted-foreground">{price}</span>
        </div>
      </div>
    </Link>
  );
}
