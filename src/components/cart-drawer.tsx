
'use client';

import { useCart } from '@/context/cart-context';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, Send, ShoppingBag, Loader2, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, collection, addDoc } from 'firebase/firestore';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, clientIp } = useCart();
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const handleWhatsAppSend = async () => {
    if (items.length === 0) return;

    setIsGeneratingLink(true);

    try {
      // Create a snapshot of the selection with IP binding
      const selectionRef = collection(db, 'selections');
      const docRef = await addDoc(selectionRef, {
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          imageUrl: item.imageUrl.startsWith('data:') ? 'Custom Studio Upload' : item.imageUrl,
          quantity: item.quantity
        })),
        totalPrice,
        clientIp: clientIp || 'Unknown',
        createdAt: new Date().toISOString()
      });

      // Standardize the WhatsApp number
      let rawNumber = config?.whatsappNumber || '263778636520';
      let sanitizedNumber = rawNumber.replace(/\D/g, '');
      
      const studioName = "Yaso Studio";
      const websiteUrl = typeof window !== 'undefined' ? window.location.origin : '';
      const shareUrl = `${websiteUrl}/selection/${docRef.id}`;
      
      let message = `Hello ${studioName}!\n\nI have curated a selection of architectural pieces from your Zimbabwean studio and would like to discuss commissioning details.\n\n`;
      message += `*View My Full Curated Selection:* \n${shareUrl}\n\n`;
      message += `Selection Summary:\n`;
      items.forEach((item, index) => {
        message += `- ${item.name} (x${item.quantity})\n`;
      });
      message += `\n*Total Value: $${totalPrice.toLocaleString()}*\n\n`;
      message += `*Origin Identity:* ${clientIp || 'Verified Network'}\n\n`;
      message += `Sent from the Yaso Architectural Studio boutique.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
      setIsCartOpen(false);
    } catch (error) {
      console.error("Failed to generate selection link", error);
      toast({
        variant: "destructive",
        title: "Inquiry Failed",
        description: "We couldn't generate a secure link for your selection. Please try again."
      });
    } finally {
      setIsGeneratingLink(false);
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md bg-black border-l border-white/5 flex flex-col p-0">
        <SheetHeader className="p-8 border-b border-white/5">
          <SheetTitle className="font-headline text-xl uppercase tracking-tighter flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Curated Selection
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white/20" />
              </div>
              <p className="font-body text-sm text-muted-foreground italic">Your selection is currently empty.</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center gap-2 p-3 bg-white/5 border border-white/5 mb-4">
                <ShieldCheck className="w-3 h-3 text-green-500" />
                <span className="text-[8px] uppercase tracking-widest text-muted-foreground">
                  Exclusive Network Session: {clientIp || 'Detecting...'}
                </span>
              </div>
              {items.map((item) => (
                <div key={item.id} className="flex gap-6 items-start group">
                  <div className="relative w-24 h-24 bg-[#0a0a0a] border border-white/5 flex-shrink-0">
                    <Image 
                      src={item.imageUrl} 
                      alt={item.name} 
                      fill 
                      className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-headline text-xs uppercase tracking-widest">{item.name}</h4>
                    <p className="text-primary font-body text-sm">${item.price.toLocaleString()}</p>
                    
                    <div className="flex items-center gap-4 pt-3">
                      <div className="flex items-center border border-white/10">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-white/5 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-[10px] font-headline">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-white/5 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <SheetFooter className="p-8 bg-[#050505] border-t border-white/5 flex flex-col gap-6">
          <div className="w-full flex justify-between items-end">
            <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Subtotal</span>
            <span className="font-headline text-2xl tracking-tighter">${totalPrice.toLocaleString()}</span>
          </div>
          
          <Button 
            disabled={items.length === 0 || isGeneratingLink}
            onClick={handleWhatsAppSend}
            className="w-full h-14 bg-white text-black hover:bg-primary hover:text-white rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all"
          >
            {isGeneratingLink ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Send className="w-4 h-4 mr-2" />
            )}
            Send Inquiry via WhatsApp
          </Button>
          
          <p className="text-[8px] uppercase tracking-widest text-center text-muted-foreground leading-relaxed">
            Network-bound inquiry. A secure link to your curated selection will be generated and sent to the studio.
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
