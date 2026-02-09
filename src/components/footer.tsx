
"use client";

import Link from "next/link";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Instagram, Linkedin, Facebook, Pointer as Pinterest, Lock } from "lucide-react";

export function Footer() {
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const socialLinks = [
    { id: "instagram", icon: Instagram, url: config?.instagram, label: "Instagram" },
    { id: "pinterest", icon: Pinterest, url: config?.pinterest, label: "Pinterest" },
    { id: "linkedin", icon: Linkedin, url: config?.linkedin, label: "LinkedIn" },
    { id: "facebook", icon: Facebook, url: config?.facebook, label: "Facebook" },
  ].filter(link => !!link.url);

  return (
    <footer className="py-24 px-8 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-6">Yaso</h3>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            {config?.footerAbout || "Timeless designs, sustainably crafted. Based in London, available globally."}
          </p>
        </div>
        <div>
          <h5 className="font-headline text-xs uppercase tracking-widest mb-6">Studio</h5>
          <ul className="flex flex-col gap-4 text-sm font-body text-muted-foreground">
            <li><Link href="/collections" className="hover:text-white transition-colors">Collections</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/bespoke" className="hover:text-white transition-colors">Bespoke</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-xs uppercase tracking-widest mb-6">Inquiries</h5>
          <ul className="flex flex-col gap-4 text-sm font-body text-muted-foreground">
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping</Link></li>
            <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-xs uppercase tracking-widest mb-6">Join Us</h5>
          <p className="font-body text-xs text-muted-foreground mb-4">Sign up for editorial updates and early access.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="bg-transparent border-b border-white/20 py-2 text-xs font-headline w-full focus:outline-none focus:border-primary transition-colors"
            />
            <button className="font-headline text-[10px] uppercase tracking-widest">Sign Up</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-headline text-muted-foreground">
        <div className="flex items-center gap-4">
          <p>© 2024 Yaso Jewellery Designs & Accessories.</p>
          <Link href="/admin" className="flex items-center gap-1 hover:text-primary transition-colors">
            <Lock className="w-2 h-2" /> Admin
          </Link>
        </div>
        <div className="flex gap-8 items-center">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          {socialLinks.map((link) => (
            <Link 
              key={link.id} 
              href={link.url!} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <link.icon className="w-3 h-3" />
              <span>{link.label}</span>
            </Link>
          ))}
          {!socialLinks.length && (
            <Link href="https://instagram.com" className="hover:text-white">Instagram</Link>
          )}
        </div>
      </div>
    </footer>
  );
}
