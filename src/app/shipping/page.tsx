
"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Truck, ShieldCheck, Globe, PackageCheck } from "lucide-react";

export default function ShippingPage() {
  useScrollReveal();

  const shippingDetails = [
    {
      icon: Globe,
      title: "Global Reach",
      description: "We offer insured architectural delivery to over 50 countries. Every piece is tracked from our Zimbabwean workshop to your door."
    },
    {
      icon: ShieldCheck,
      title: "Secure Transit",
      description: "All shipments are fully insured. We use premium couriers specialized in high-value assets to ensure your piece arrives in pristine condition."
    },
    {
      icon: PackageCheck,
      title: "Studio Packaging",
      description: "Your selection arrives in a signature Yaso architectural case, designed to preserve the form and brilliance of your jewellery."
    }
  ];

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-16 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-4 block">Logistics</span>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter leading-none mb-6">
            Architectural <span className="italic text-muted-foreground">Delivery</span>
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
            Ensuring your curated selection reaches you with the same precision and care with which it was crafted.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {shippingDetails.map((detail, idx) => (
            <div key={idx} className="reveal-on-scroll space-y-4">
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/5">
                <detail.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-headline text-lg uppercase tracking-widest">{detail.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {detail.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto reveal-on-scroll space-y-12 bg-[#050505] p-12 border border-white/5">
          <div className="space-y-4">
            <h2 className="font-headline text-2xl uppercase tracking-tight">Timeline & Rates</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Standard delivery within Zimbabwe typically occurs within 2-4 business days. International architectural shipping requires 7-14 business days, depending on customs clearance in your specific region.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="font-headline text-2xl uppercase tracking-tight">Customs & Duties</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Please note that international orders may be subject to import duties and taxes, which are determined by your local customs office. These charges are the responsibility of the client.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
