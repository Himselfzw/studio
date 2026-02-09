
"use client";

import { useState, useEffect, useRef } from "react";
import { X, Search as SearchIcon, ArrowRight } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const db = useFirestore();

  // Fetch products for searching
  const productsQuery = useMemoFirebase(() => {
    return query(collection(db, "products"), limit(20));
  }, [db]);
  const { data: products } = useCollection(productsQuery);

  // Fetch collections for searching
  const collectionsQuery = useMemoFirebase(() => {
    return query(collection(db, "collections"), limit(10));
  }, [db]);
  const { data: collections } = useCollection(collectionsQuery);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "unset";
      setSearchTerm("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = products?.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const filteredCollections = collections?.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl animate-fade-in flex flex-col">
      <div className="flex justify-between items-center px-8 py-8 border-b border-white/5">
        <div className="flex items-center gap-4 flex-1 max-w-2xl">
          <SearchIcon className="w-6 h-6 text-primary" />
          <input
            ref={inputRef}
            type="text"
            placeholder="SEARCH PIECES, COLLECTIONS..."
            className="w-full bg-transparent border-none text-2xl font-headline uppercase tracking-tight focus:outline-none placeholder:text-white/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-white/5 rounded-full transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-12 scrollbar-hide">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Results Section */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">Products</h3>
              {searchTerm && filteredProducts.length === 0 ? (
                <p className="text-white/40 font-body italic">No products found matching your search.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredProducts.map((product) => {
                    const img = PlaceHolderImages.find(i => i.id === product.imageId);
                    return (
                      <Link 
                        key={product.id} 
                        href={`/product/${product.id}`}
                        onClick={onClose}
                        className="group flex gap-6 items-center p-4 bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10"
                      >
                        <div className="relative w-24 h-24 overflow-hidden flex-shrink-0">
                          {img && (
                            <Image 
                              src={img.imageUrl} 
                              alt={product.name} 
                              fill 
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <span className="text-[8px] uppercase tracking-widest text-primary mb-1 block">{product.category}</span>
                          <h4 className="font-headline text-lg uppercase leading-tight mb-1">{product.name}</h4>
                          <p className="text-sm font-body text-white/60">${product.price?.toLocaleString()}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Collections Section */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">Collections</h3>
              <div className="space-y-4">
                {filteredCollections.map((coll) => (
                  <Link 
                    key={coll.id} 
                    href={`/collections/${coll.id}`}
                    onClick={onClose}
                    className="block group py-3 border-b border-white/5 hover:border-primary transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-headline text-lg uppercase tracking-wider group-hover:text-primary transition-colors">
                        {coll.name}
                      </span>
                      <span className="text-[9px] text-white/30 uppercase tracking-widest">{coll.group}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-8 border-t border-white/5">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">Explore</h3>
              <div className="flex flex-wrap gap-4">
                {['Solitaire', '18K Gold', 'Bridal', 'Geometric'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="px-4 py-2 bg-white/5 hover:bg-primary/20 text-[10px] uppercase tracking-widest border border-white/10 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
