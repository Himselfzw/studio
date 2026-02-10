"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useDoc, useMemoFirebase, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  useScrollReveal();
  const db = useFirestore();

  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-16 px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center reveal-on-scroll">
          <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-4 block">Contact Us</span>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-6 leading-none">
            Get In <span className="italic text-muted-foreground">Touch</span>
          </h1>
          <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Whether you have a question about a piece in our catalog or wish to discuss a bespoke commission, our team is here to assist.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Studio Info */}
          <div className="space-y-12 reveal-on-scroll">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <Mail className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Email Inquiries</span>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  {config?.studioEmail || "studio@yaso-designs.com"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <Phone className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Phone Support</span>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  {config?.studioPhone || "0778636520"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Visit the Studio</span>
                </div>
                <p className="font-body text-sm text-muted-foreground whitespace-pre-line">
                  {config?.studioAddress || "Main Architectural Studio\nHarare, Zimbabwe"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <Clock className="w-4 h-4" />
                  <span className="font-headline text-[10px] uppercase tracking-widest">Studio Hours</span>
                </div>
                <p className="font-body text-sm text-muted-foreground whitespace-pre-line">
                  {config?.studioHours || "Monday – Friday: 09:00 – 17:00\nSaturday: By Appointment Only"}
                </p>
              </div>
            </div>

            <div className="aspect-video relative overflow-hidden border border-white/5 grayscale opacity-60">
               {/* Simplified map placeholder */}
               <div className="absolute inset-0 bg-[#0a0a0a] flex items-center justify-center">
                  <span className="font-headline text-[10px] uppercase tracking-[0.5em] text-white/20">Studio Location Map</span>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal-on-scroll">
            <h2 className="font-headline text-2xl uppercase tracking-tight mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input className="bg-transparent border-white/10 rounded-none h-12" placeholder="YOUR NAME" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input className="bg-transparent border-white/10 rounded-none h-12" placeholder="YOUR EMAIL" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Subject</label>
                <Input className="bg-transparent border-white/10 rounded-none h-12" placeholder="INQUIRY TYPE" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Message</label>
                <Textarea className="bg-transparent border-white/10 rounded-none min-h-[120px]" placeholder="HOW CAN WE HELP YOU?" />
              </div>
              <Button className="w-full bg-white text-black font-headline text-xs uppercase tracking-[0.3em] h-14 rounded-none hover:bg-primary hover:text-white transition-all">
                Submit Inquiry
              </Button>
            </form>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
