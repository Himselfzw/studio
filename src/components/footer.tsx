
"use client";

import Link from "next/link";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { Logo } from "@/components/logo";

const PinterestIcon = (props: any) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 22c.666-3.333 2.333-11 2.333-11S9.5 9.5 9.5 8.1c0-2.26 1.31-3.95 2.94-3.95 1.39 0 2.06 1.04 2.06 2.29 0 1.4-.89 3.48-1.35 5.42-.38 1.62.81 2.94 2.41 2.94 2.89 0 5.11-3.05 5.11-7.44 0-3.89-2.8-6.61-6.79-6.61-4.63 0-7.35 3.47-7.35 7.06 0 1.4.54 2.9 1.21 3.71.13.16.15.3.11.47l-.46 1.86c-.07.3-.24.36-.55.22C5.07 11.23 4 9.17 4 6.94 4 3.03 7.15 0 12.35 0 16.5 0 19.67 2.96 19.67 6.93c0 4.12-2.6 7.44-6.2 7.44-1.21 0-2.35-.63-2.74-1.37l-.74 2.84c-.27 1.04-1 2.34-1.5 3.16" />
  </svg>
);

export function Footer() {
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const logoMediaRef = useMemoFirebase(() => config?.logoMediaId ? doc(db, "media", config.logoMediaId) : null, [db, config?.logoMediaId]);
  const { data: logoMedia } = useDoc(logoMediaRef);

  const instagramUrl = config?.instagram || "https://www.instagram.com/yaso_jewellerydesigns?utm_source=qr&igsh=MW13NHE2eWg4cDE2Mg==";

  const socialLinks = [
    { id: "instagram", icon: Instagram, url: instagramUrl, label: "Instagram" },
    { id: "pinterest", icon: PinterestIcon, url: config?.pinterest, label: "Pinterest" },
    { id: "linkedin", icon: Linkedin, url: config?.linkedin, label: "LinkedIn" },
    { id: "facebook", icon: Facebook, url: config?.facebook, label: "Facebook" },
  ].filter(link => !!link.url);

  return (
    <footer className="py-12 md:py-16 px-6 md:px-8 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <Link href="/">
            <Logo variant="footer" src={logoMedia?.fileUrl} className="items-start mb-6" />
          </Link>
          <p className="font-body text-[10px] md:text-xs text-muted-foreground leading-relaxed mt-4">
            {config?.footerAbout || "Zimbabwean-owned and based retailer of fine jewellery and accessories. We blend curated global elegance with exclusive, architectural house collections hand-sculpted in Zimbabwe since 2018."}
          </p>
        </div>
        <div>
          <h5 className="font-headline text-[10px] uppercase tracking-widest mb-4 text-primary">Explore</h5>
          <ul className="flex flex-col gap-3 text-[9px] md:text-xs font-headline uppercase tracking-widest text-muted-foreground">
            <li><Link href="/collections" className="hover:text-white transition-colors">Boutique</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">Our Narrative</Link></li>
            <li><Link href="/bespoke" className="hover:text-white transition-colors">Custom Designs</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-[10px] uppercase tracking-widest mb-4 text-primary">Inquiries</h5>
          <ul className="flex flex-col gap-3 text-[9px] md:text-xs font-headline uppercase tracking-widest text-muted-foreground">
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping</Link></li>
            <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-[10px] uppercase tracking-widest mb-4 text-primary">Journal</h5>
          <p className="font-body text-[9px] text-muted-foreground mb-3 uppercase tracking-widest">Subscribe for curated updates.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="EMAIL" 
              className="bg-transparent border-b border-white/20 py-2 text-[10px] font-headline w-full focus:outline-none focus:border-primary transition-colors"
            />
            <button className="font-headline text-[10px] uppercase tracking-widest text-primary">Join</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 md:mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.3em] font-headline text-muted-foreground">
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <p>© 2026 Yaso Jewellery Designs. | Zimbabwean Owned & Based | Designed by PROGRESS FINIYASI</p>
          <div className="flex items-center gap-4">
            <span className="text-primary font-bold tracking-[0.4em]">0778636520</span>
          </div>
        </div>
        <div className="flex gap-6 items-center flex-wrap justify-center">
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
        </div>
      </div>
    </footer>
  );
}
