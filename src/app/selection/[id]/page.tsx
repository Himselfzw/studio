
'use client';

import { useParams } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingBag, ArrowLeft, MessageCircle, Calendar, Globe, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { format } from 'date-fns';

export default function SelectionViewPage() {
  useScrollReveal();
  const { id } = useParams();
  const db = useFirestore();

  const selectionRef = useMemoFirebase(() => doc(db, 'selections', id as string), [db, id]);
  const { data: selection, isLoading } = useDoc(selectionRef);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black">
        <Navigation />
        <div className="pt-32 px-8 max-w-4xl mx-auto space-y-12">
          <Skeleton className="h-20 w-3/4" />
          <div className="space-y-4">
            <Skeleton className="h-[200px] w-full" />
            <Skeleton className="h-[200px] w-full" />
          </div>
        </div>
      </main>
    );
  }

  if (!selection) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center">
        <Navigation />
        <div className="text-center space-y-6">
          <h1 className="font-headline text-2xl uppercase">Selection Not Found</h1>
          <p className="text-muted-foreground text-sm">This architectural selection may have expired or was removed.</p>
          <Button asChild variant="outline" className="border-white/10 uppercase tracking-widest text-[10px]">
            <Link href="/collections">Back to Gallery</Link>
          </Button>
        </div>
        <Footer />
      </main>
    );
  }

  const creationDate = selection.createdAt ? format(new Date(selection.createdAt), 'MMMM do, yyyy HH:mm') : 'Unknown';
  const locationLabel = (selection.clientCity && selection.clientCountry) 
    ? `${selection.clientCity}, ${selection.clientCountry}` 
    : 'Verified Origin';

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-20 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div className="space-y-4">
              <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] block">Customer Inquiry</span>
              <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter leading-tight">
                Curated <span className="italic text-muted-foreground">Selection</span>
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  <span>{creationDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-3 h-3" />
                  <span>{selection.items?.length || 0} Pieces</span>
                </div>
                <div className="flex items-center gap-2 text-primary/60">
                  <MapPin className="w-3 h-3" />
                  <span>{locationLabel}</span>
                </div>
              </div>
            </div>
            <Link href="/contact" className="w-full md:w-auto">
              <Button className="w-full bg-white text-black hover:bg-primary hover:text-white h-12 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] px-8">
                <MessageCircle className="w-4 h-4 mr-2" /> Start Discussion
              </Button>
            </Link>
          </div>

          <div className="space-y-6">
            {selection.items?.map((item: any, idx: number) => (
              <div key={idx} className="bg-card border border-white/5 p-6 flex flex-col sm:flex-row gap-8 items-center reveal-on-scroll">
                <div className="relative w-32 h-32 bg-[#0a0a0a] border border-white/5 flex-shrink-0">
                  {item.imageUrl && item.imageUrl !== 'Custom Studio Upload' ? (
                    <Image 
                      src={item.imageUrl} 
                      alt={item.name} 
                      fill 
                      className="object-cover opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                       <ShoppingBag className="w-8 h-8 text-white/5" />
                    </div>
                  )}
                </div>
                <div className="flex-1 text-center sm:text-left space-y-2">
                  <h3 className="font-headline text-xl uppercase tracking-tight">{item.name}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs uppercase tracking-widest text-muted-foreground">
                    <span className="text-primary">${item.price?.toLocaleString()}</span>
                    <span className="hidden sm:block opacity-20">|</span>
                    <span>Quantity: {item.quantity}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline text-lg tracking-tighter">
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center md:items-end space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Selection Total Value</span>
            <p className="font-headline text-4xl md:text-6xl tracking-tighter text-white">
              ${selection.totalPrice?.toLocaleString()}
            </p>
          </div>

          <div className="mt-24 py-12 px-8 bg-primary/5 border border-primary/10 text-center space-y-6">
            <h4 className="font-headline text-sm uppercase tracking-[0.3em] text-primary">Inquiry Reference</h4>
            <p className="font-body text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
              This snapshot has been secured for the Yaso Architectural Studio. Refer to selection ID <span className="text-white font-code">{id}</span> and origin location <span className="text-white">{locationLabel}</span> during your private consultation.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
