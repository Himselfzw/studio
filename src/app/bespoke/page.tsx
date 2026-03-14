
"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useDoc, useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { doc, collection, query, orderBy } from "firebase/firestore";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, Loader2, ArrowRight, Share2 } from "lucide-react";
import { generateInspiration, type InspirationOutput } from "@/ai/flows/bespoke-inspiration";
import { toast } from "@/hooks/use-toast";

export default function BespokePage() {
  useScrollReveal();
  const db = useFirestore();

  const bespokeRef = useMemoFirebase(() => doc(db, "bespokePages", "main"), [db]);
  const { data: bespokeData } = useDoc(bespokeRef);

  const stepsRef = useMemoFirebase(() => query(collection(db, "bespokePages", "main", "steps"), orderBy("order", "asc")), [db]);
  const { data: steps } = useCollection(stepsRef);

  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const [aiBrief, setAiBrief] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<InspirationOutput | null>(null);

  const defaults = {
    heroTitle: "Bespoke Workshop",
    heroDescription: "The journey of a custom piece is a deeply personal collaboration. We transform your vision into a physical legacy, crafted with architectural precision and timeless artistry.",
    imageUrl: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1200&h=600&auto=format&fit=crop"
  };

  const content = {
    ...defaults,
    ...bespokeData
  };

  const displayHeroUrl = content.imageUrl || defaults.imageUrl;

  const defaultSteps = [
    { title: "Consultation", description: "A private session to discuss inspiration, materials, and the story you wish to tell." },
    { title: "Design & Sketch", description: "Our designers translate ideas into detailed hand-drawn sketches and 3D renderings." },
    { title: "Creation", description: "Master artisans hand-sculpt your piece using traditional techniques and modern precision." }
  ];

  const displaySteps = steps && steps.length > 0 ? steps : defaultSteps;

  const handleAiInspiration = async () => {
    if (!aiBrief.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateInspiration({ brief: aiBrief });
      setAiResult(result);
      toast({ title: "Vision Captured", description: "The AI has interpreted your architectural brief." });
    } catch (error) {
      toast({ variant: "destructive", title: "Generation Fault", description: "The studio AI is currently occupied." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShareVision = () => {
    if (!aiResult) return;
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    
    // Safeguard URL construction
    const imageUrlRef = (aiResult.imageUrl && typeof aiResult.imageUrl === 'string' && aiResult.imageUrl.startsWith('/api')) 
      ? `${origin}${aiResult.imageUrl}` 
      : 'Vision Visual Reference';

    // Standardize the WhatsApp number
    let rawNumber = config?.whatsappNumber || '263778636520';
    let sanitizedNumber = rawNumber.replace(/\D/g, '');
    if (sanitizedNumber.length <= 10 && !sanitizedNumber.startsWith('263')) {
      sanitizedNumber = '263' + (sanitizedNumber.startsWith('0') ? sanitizedNumber.slice(1) : sanitizedNumber);
    }

    const msg = `Hello Yaso Studio!\n\nI used your AI Inspiration Engine and captured this vision for a bespoke piece:\n\n" ${aiResult.visionText} "\n\n*Vision Reference:* ${imageUrlRef}\n\nI would like to discuss commissioning this design.`;
    
    window.open(`https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    
    toast({
      title: "Vision Dispatched",
      description: "Opening WhatsApp to share your architectural vision with our design team."
    });
  };

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-24 pb-12 px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="reveal-on-scroll">
            <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-4 block">Bespoke Inquiries</span>
            <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-5 leading-[0.9]">
              {content.heroTitle}
            </h1>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {content.heroDescription}
            </p>
          </div>
          <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden border border-white/5 reveal-on-scroll">
            {displayHeroUrl && (
              <Image 
                src={displayHeroUrl} 
                alt="Workshop" 
                fill 
                className="object-cover opacity-60"
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* AI Inspiration Tool */}
      <section className="py-20 px-8 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal-on-scroll">
            <div className="flex justify-center mb-4">
              <Sparkles className="text-primary w-6 h-6 animate-pulse" />
            </div>
            <h2 className="font-headline text-3xl uppercase tracking-tight">AI Inspiration Engine</h2>
            <p className="text-muted-foreground text-sm mt-3">Describe a fleeting thought or a detailed vision. Let our architectural AI kickstart your journey.</p>
          </div>

          <div className="space-y-8 reveal-on-scroll">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input 
                value={aiBrief}
                onChange={(e) => setAiBrief(e.target.value)}
                placeholder="e.g., A gold band reflecting the Zambezi's sunset..."
                className="bg-transparent border-white/10 h-14 rounded-none flex-1 text-sm font-body"
              />
              <Button 
                onClick={handleAiInspiration}
                disabled={isGenerating || !aiBrief}
                className="h-14 px-10 bg-white text-black font-headline text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all rounded-none"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Interpret Vision"}
              </Button>
            </div>

            {aiResult && aiResult.imageUrl && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-black border border-white/5 animate-fade-in">
                <div className="space-y-4">
                  <h3 className="font-headline text-[10px] uppercase tracking-widest text-primary">Architectural Interpretation</h3>
                  <p className="font-body text-sm leading-relaxed italic text-white/80">{aiResult.visionText}</p>
                  <div className="flex flex-col gap-3 pt-4">
                    <Button 
                      onClick={handleShareVision}
                      className="bg-white text-black hover:bg-primary hover:text-white font-headline text-[10px] uppercase tracking-widest rounded-none h-12"
                    >
                      <Share2 className="mr-2 w-4 h-4" /> Share with Studio
                    </Button>
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground text-center">Inquiry will be sent via WhatsApp with vision reference.</p>
                  </div>
                </div>
                <div className="relative aspect-square border border-white/10 overflow-hidden">
                  <Image src={aiResult.imageUrl} alt="AI Vision" fill className="object-cover" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 reveal-on-scroll">
            <h2 className="font-headline text-3xl uppercase tracking-tight">The <span className="italic text-primary">Process</span></h2>
            <p className="font-body text-xs text-muted-foreground mt-2 uppercase tracking-[0.2em]">From Vision to Form</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displaySteps.map((step, idx) => (
              <div key={idx} className="reveal-on-scroll group">
                <div className="flex items-baseline gap-4 mb-3">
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

      {/* FAQ Section */}
      <section className="py-12 px-8 bg-black">
        <div className="max-w-3xl mx-auto reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-tight mb-10 text-center">Common <span className="italic text-primary">Questions</span></h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-white/5">
              <AccordionTrigger className="font-headline uppercase text-[10px] tracking-widest py-6 hover:no-underline hover:text-primary">How long does a commission take?</AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed">
                Typically, a bespoke piece requires 4 to 8 weeks from the final sketch approval to completion, depending on the complexity and sourcing of rare gemstones.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-white/5">
              <AccordionTrigger className="font-headline uppercase text-[10px] tracking-widest py-6 hover:no-underline hover:text-primary">Can I use my own stones?</AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed">
                Yes, we frequently work with heirloom gemstones. Our artisans will first inspect the quality and durability of your stone before incorporating it into an architectural Yaso setting.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-white/5">
              <AccordionTrigger className="font-headline uppercase text-[10px] tracking-widest py-6 hover:no-underline hover:text-primary">What materials are available?</AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed">
                We primarily work with 18K Yellow, White, and Rose Gold, as well as Platinum. All our materials are ethically sourced and hand-refined in our workshop.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10 reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-[0.3em] mb-4">Start Your Commission</h2>
          <p className="font-body text-sm text-muted-foreground">Please share a few details about your project. We respond to all inquiries within 48 hours.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal-on-scroll">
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
