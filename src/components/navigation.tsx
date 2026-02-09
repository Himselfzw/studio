
"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu } from "lucide-react";

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="font-headline text-lg tracking-widest hover-underline uppercase">
          Yaso
        </Link>
      </div>
      
      <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-widest font-headline">
        <Link href="/collections" className="hover-underline">Collections</Link>
        <Link href="/about" className="hover-underline">Materials</Link>
        <Link href="/bespoke" className="hover-underline">Bespoke</Link>
      </div>

      <div className="flex items-center gap-6">
        <button className="p-1 hover:text-primary transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-1 hover:text-primary transition-colors">
          <ShoppingBag className="w-5 h-5" />
        </button>
        <button className="p-1 md:hidden hover:text-primary transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}
