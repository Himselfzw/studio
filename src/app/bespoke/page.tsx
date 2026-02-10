"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useDoc, useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { doc, collection, query, orderBy } from "firebase/firestore";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function BespokePage() {
  useScrollReveal();
  const db = useFirestore();

  const bespokeRef = useMemoFirebase(() => doc(db, "bespokePages", "main"), [db]);
  const { data: bespokeData } = useDoc(bespokeRef);

  const stepsRef = useMemoFirebase(() => query(collection(db, "bespokePages", "main", "steps"), orderBy("order", "asc")), [db]);
  const { data: steps } = useCollection(stepsRef);

  const content = bespokeData || {
    heroTitle: "Bespoke Workshop",
    heroDescription: "The journey of a custom piece is a deeply personal collaboration. We transform your vision into a physical legacy, crafted with architectural precision and timeless artistry.",
    imageUrl: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1200&h=600&auto=format&fit=crop"
  };

  const defaultSteps = [
    { title: "Consultation", description: "A private session to discuss inspiration, materials, and the story you wish to tell." },
    { title: "Design & Sketch", description: "Our designers translate ideas into detailed hand-drawn sketches and 3D renderings." },
    { title: "Creation", description: "Master artisans hand-sculpt your piece using traditional techniques and modern precision." }
  ];

  const displaySteps = steps && steps.length > 0 ? steps : defaultSteps;

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-16 px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="reveal-on-scroll">
            <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-4 block">Bespoke Inquiries</span>
            <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-6 leading-[0.9]">
              {content.heroTitle}
            </h1>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {content.heroDescription}
            </p>
          </div>
          <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden border border-white/5 reveal-on-scroll">
            <Image 
              src={content.imageUrl} 
              alt="Workshop" 
              fill 
              className="object-cover opacity-60"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 reveal-on-scroll">
            <h2 className="font-headline text-3xl uppercase tracking-tight">The <span className="italic text-primary">Process</span></h2>
            <p className="font-body text-xs text-muted-foreground mt-2 uppercase tracking-[0.2em]">From Vision to Form</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {displaySteps.map((step, idx) => (
              <div key={idx} className="reveal-on-scroll group">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-headline text-3xl text-primary/20 group-hover:text-primary transition-colors duration-500">
                    0{idx + 1}
                  </span>
                  <h3 className="font-headline text-lg uppercase tracking-widest">{step.title}</h3>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12 reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-[0.3em] mb-4">Start Your Commission</h2>
          <p className="font-body text-sm text-muted-foreground">Please share a few details about your project. We respond to all inquiries within 48 hours.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 reveal-on-scroll">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Full Name</label>
            <Input className="bg-transparent border-white/10 rounded-none h-12" placeholder="JANE DOE" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Email Address</label>
            <Input className="bg-transparent border-white/10 rounded-none h-12" placeholder="EMAIL@EXAMPLE.COM" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Project Description</label>
            <Textarea className="bg-transparent border-white/10 rounded-none min-h-[120px]" placeholder="Tell us about the piece you imagine..." />
          </div>
          <div className="md:col-span-2">
            <Button className="w-full bg-white text-black font-headline text-xs uppercase tracking-[0.3em] h-14 rounded-none hover:bg-primary hover:text-white transition-all">
              Send Inquiry
            </Button>
          </div>
        </form>
      </section>

      <Footer />
    </main>
  );
}
