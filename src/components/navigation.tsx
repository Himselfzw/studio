
"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu, Lock } from "lucide-react";
import { useState } from "react";
import { SearchOverlay } from "@/components/search-overlay";
import { useUser } from "@/firebase";
import { useCart } from "@/context/cart-context";

export function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user } = useUser();
  const { setIsCartOpen, totalItems } = useCart();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-headline text-lg tracking-widest hover-underline uppercase">
            Yaso
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-widest font-headline">
          <Link href="/collections" className="hover-underline">Collections</Link>
          <Link href="/about" className="hover-underline">About</Link>
          <Link href="/bespoke" className="hover-underline">Bespoke</Link>
          <Link href="/contact" className="hover-underline">Contact</Link>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-1 hover:text-primary transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <Link href="/login" className={`p-1 transition-colors ${user ? 'text-primary' : 'hover:text-primary'}`} aria-label="Portal">
            <Lock className="w-5 h-5" />
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-1 hover:text-primary transition-colors relative" 
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-black text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="p-1 md:hidden hover:text-primary transition-colors" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
