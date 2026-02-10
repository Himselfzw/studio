'use client';

import { useCart } from '@/context/cart-context';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, Send, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const handleWhatsAppSend = () => {
    if (items.length === 0) return;

    // Standardize the WhatsApp number for the API
    // Priority: 1. Configured number, 2. Hardcoded fallback
    let rawNumber = config?.whatsappNumber || '0778636520';
    let sanitizedNumber = rawNumber.replace(/\D/g, '');
    
    // Ensure Zimbabwe country code (263) is present
    if (sanitizedNumber.startsWith('0') && sanitizedNumber.length === 10) {
      sanitizedNumber = '263' + sanitizedNumber.substring(1);
    } else if (sanitizedNumber.length === 9) {
      sanitizedNumber = '263' + sanitizedNumber;
    }
    
    const studioName = "Yaso Studio";
    
    let message = `Hello ${studioName}!\n\nI have curated a selection of architectural pieces from your Zimbabwean studio and would like to discuss commissioning details:\n\n`;
    
    items.forEach((item, index) => {
      message += `*${index + 1}. ${item.name.toUpperCase()}*\n`;
      message += `Price: $${item.price.toLocaleString()}\n`;
      message += `Quantity: ${item.quantity}\n`;
      
      // Include the image URL for visual reference.
      // Base64 images (starting with 'data:') are skipped to avoid breaking the URL length limits.
      if (item.imageUrl && !item.imageUrl.startsWith('data:')) {
        message += `View Image: ${item.imageUrl}\n`;
      } else if (item.imageUrl && item.imageUrl.startsWith('data:')) {
        message += `(Custom Studio Upload)\n`;
      }
      message += `\n`;
    });
    
    message += `*Total Selection Value: $${totalPrice.toLocaleString()}*\n\n`;
    message += `I look forward to your response regarding these legacies.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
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
            items.map((item) => (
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
            ))
          )}
        </div>

        <SheetFooter className="p-8 bg-[#050505] border-t border-white/5 flex flex-col gap-6">
          <div className="w-full flex justify-between items-end">
            <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Subtotal</span>
            <span className="font-headline text-2xl tracking-tighter">${totalPrice.toLocaleString()}</span>
          </div>
          
          <Button 
            disabled={items.length === 0}
            onClick={handleWhatsAppSend}
            className="w-full h-14 bg-white text-black hover:bg-primary hover:text-white rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all"
          >
            <Send className="w-4 h-4 mr-2" /> Send Inquiry via WhatsApp
          </Button>
          
          <p className="text-[8px] uppercase tracking-widest text-center text-muted-foreground leading-relaxed">
            Your selection will be sent as a formatted catalogue with clickable visual image links.
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
