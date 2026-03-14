
"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu, Lock } from "lucide-react";
import { useState } from "react";
import { SearchOverlay } from "@/components/search-overlay";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useCart } from "@/context/cart-context";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";

export function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user } = useUser();
  const { setIsCartOpen, totalItems } = useCart();
  const db = useFirestore();

  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const logoMediaRef = useMemoFirebase(() => config?.logoMediaId ? doc(db, "media", config.logoMediaId) : null, [db, config?.logoMediaId]);
  const { data: logoMedia } = useDoc(logoMediaRef);

  const navLinks = [
    { href: "/collections", label: "Collections" },
    { href: "/about", label: "About" },
    { href: "/bespoke", label: "Bespoke" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center">
          <Link href="/" className="hover:opacity-70 transition-opacity">
            <Logo variant="nav" src={logoMedia?.fileUrl} className="flex-row items-center gap-2" />
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-headline">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover-underline">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-1 hover:text-primary transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          
          <Link href="/login" className={`p-1 transition-colors ${user ? 'text-primary' : 'hover:text-primary'} hidden sm:block`} aria-label="Portal">
            <Lock className="w-4 h-4" />
          </Link>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-1 hover:text-primary transition-colors relative" 
            aria-label="Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-black text-[7px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="p-1 md:hidden hover:text-primary transition-colors" aria-label="Menu">
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-l border-white/5 p-0 flex flex-col w-[280px] sm:w-[300px]">
              <SheetHeader className="p-8 border-b border-white/5 text-left">
                <SheetTitle className="font-headline text-xl uppercase tracking-tighter text-white">
                  Studio Menu
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col p-8 gap-8">
                {navLinks.map((link) => (
                  <SheetTrigger key={link.href} asChild>
                    <Link 
                      href={link.href} 
                      className="font-headline text-lg uppercase tracking-[0.2em] hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </SheetTrigger>
                ))}
              </div>
              <div className="mt-auto p-8 border-t border-white/5 bg-zinc-950/50">
                <SheetTrigger asChild>
                  <Link href="/login" className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <Lock className={`w-4 h-4 ${user ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="font-headline text-[10px] uppercase tracking-[0.4em] text-muted-foreground group-hover:text-white transition-colors">
                        {user ? 'Management Active' : 'Studio Portal'}
                      </span>
                    </div>
                  </Link>
                </SheetTrigger>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
