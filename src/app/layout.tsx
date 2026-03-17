
import type { Metadata } from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { CartProvider } from '@/context/cart-context';
import { CartDrawer } from '@/components/cart-drawer';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Yaso Jewellery | Architectural Designs & Curation',
  description: 'Zimbabwean-owned fine jewellery studio. Discover curated retail collections and exclusive hand-sculpted bespoke designs crafted with architectural precision.',
  keywords: 'jewellery, Zimbabwean jewellery, bespoke designs, gold rings, architectural jewellery, Yaso Studio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-black text-foreground">
        <FirebaseClientProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <Toaster />
          </CartProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
