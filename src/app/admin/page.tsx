
"use client";

import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  Package, 
  Info, 
  Hammer, 
  Mail, 
  ArrowRight,
  LayoutDashboard
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const adminSections = [
    {
      title: "Catalog Manager",
      description: "Manage your jewellery pieces, prices, and categories.",
      icon: Package,
      href: "/admin/products",
      color: "text-blue-500"
    },
    {
      title: "Bespoke Workshop",
      description: "Edit custom commission steps and workshop content.",
      icon: Hammer,
      href: "/admin/bespoke",
      color: "text-orange-500"
    },
    {
      title: "About Page",
      description: "Update your studio story and team members.",
      icon: Info,
      href: "/admin/about",
      color: "text-green-500"
    },
    {
      title: "Global Settings",
      description: "Manage contact info, social links, and brand text.",
      icon: Settings,
      href: "/admin/settings",
      color: "text-purple-500"
    }
  ];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-5xl mx-auto space-y-12">
        <header>
          <div className="flex items-center gap-3 text-primary mb-4">
            <LayoutDashboard className="w-6 h-6" />
            <span className="font-headline text-xs uppercase tracking-[0.4em]">Control Center</span>
          </div>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter">Studio Dashboard</h1>
          <p className="text-muted-foreground font-body mt-4 max-w-2xl">
            Welcome to your management suite. From here, you can control every structural and textual element of the Yaso digital boutique.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminSections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.href} className="bg-card border-white/10 hover:border-primary/50 transition-colors group">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-lg bg-white/5 ${section.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Link href={section.href}>
                      <Button variant="ghost" size="icon" className="group-hover:text-primary">
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                  <CardTitle className="font-headline text-xl uppercase tracking-tight mt-4">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {section.description}
                  </p>
                  <Link href={section.href} className="inline-block mt-6">
                    <Button variant="outline" className="border-white/10 text-[10px] uppercase tracking-widest font-headline">
                      Manage Section
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section className="pt-12 border-t border-white/5">
          <div className="bg-primary/5 border border-primary/20 p-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2">
              <h3 className="font-headline text-lg uppercase">Need help?</h3>
              <p className="text-sm text-muted-foreground font-body">Changes made here are reflected on the live site instantly.</p>
            </div>
            <Link href="/contact">
              <Button className="bg-white text-black hover:bg-primary hover:text-white transition-colors uppercase font-headline text-xs tracking-widest px-8 h-12">
                <Mail className="w-4 h-4 mr-2" /> Support Inquiry
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
