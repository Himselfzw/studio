
"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { RotateCcw, ShieldAlert, HeartHandshake } from "lucide-react";

export default function ReturnsPage() {
  useScrollReveal();

  const returnPrinciples = [
    {
      icon: RotateCcw,
      title: "14-Day Review",
      description: "We offer a 14-day return period for all ready-to-wear retail pieces, provided they are in their original architectural condition."
    },
    {
      icon: ShieldAlert,
      title: "Exclusions",
      description: "Bespoke commissions and customized engravings are permanent legacies and cannot be returned or exchanged."
    },
    {
      icon: HeartHandshake,
      title: "Quality Guarantee",
      description: "Every Yaso piece is inspected twice before dispatch. If you identify a structural fault, we provide complimentary architectural restoration."
    }
  ];

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-16 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-4 block">Assurance</span>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter leading-none mb-6">
            Returns & <span className="italic text-muted-foreground">Exchanges</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
            Our commitment to quality extends far beyond the moment of purchase. We ensure your experience with the studio is seamless.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {returnPrinciples.map((principle, idx) => (
            <div key={idx} className="reveal-on-scroll space-y-4">
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/5">
                <principle.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-headline text-lg uppercase tracking-widest">{principle.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto reveal-on-scroll space-y-12 bg-[#050505] p-12 border border-white/5">
          <div className="space-y-4">
            <h2 className="font-headline text-2xl uppercase tracking-tight">The Return Process</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              To initiate a return, please contact the studio via our inquiry form or WhatsApp. Once the request is approved, you will receive a secure shipping label. Pieces must be returned in their original architectural packaging with all certificates included.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="font-headline text-2xl uppercase tracking-tight">Refunds</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Once your return is received and inspected by our master artisans, your refund will be processed to the original payment method within 7-10 business days.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
