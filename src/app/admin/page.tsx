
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
  LayoutDashboard,
  Lock,
  Unlock,
  LogOut
} from "lucide-react";
import Link from "next/link";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AdminDashboard() {
  useScrollReveal();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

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
        
        {/* Auth Status Bar */}
        {!isUserLoading && !user && (
          <div className="bg-primary/10 border border-primary/20 p-8 flex flex-col md:flex-row justify-between items-center gap-6 reveal-on-scroll">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline text-lg uppercase">Read-Only Mode</h3>
                <p className="text-sm text-muted-foreground">You must authenticate via the portal to save changes to the studio database.</p>
              </div>
            </div>
            <Link href="/login">
              <Button className="bg-white text-black hover:bg-primary hover:text-white px-8 h-12 uppercase font-headline text-xs tracking-widest">
                Go to Portal
              </Button>
            </Link>
          </div>
        )}

        {user && (
          <div className="flex justify-between items-center reveal-on-scroll">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500">
              <Unlock className="w-3 h-3" />
              <span>Authenticated Management Session Active</span>
            </div>
            <Button onClick={handleLogout} variant="ghost" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-red-500">
              <LogOut className="w-3 h-3 mr-2" /> End Session
            </Button>
          </div>
        )}

        <header className="reveal-on-scroll">
          <div className="flex items-center gap-3 text-primary mb-4">
            <LayoutDashboard className="w-6 h-6" />
            <span className="font-headline text-xs uppercase tracking-[0.4em]">Control Center</span>
          </div>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter">Studio Dashboard</h1>
          <p className="text-muted-foreground font-body mt-4 max-w-2xl text-lg">
            Welcome to your management suite. From here, you can control every structural and textual element of the Yaso digital boutique.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminSections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.href} className="bg-card border-white/10 hover:border-primary/50 transition-all duration-500 group reveal-on-scroll">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className={`p-4 rounded-lg bg-white/5 ${section.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Link href={section.href}>
                      <Button variant="ghost" size="icon" className="group-hover:text-primary transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                  <CardTitle className="font-headline text-2xl uppercase tracking-tight mt-6">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {section.description}
                  </p>
                  <Link href={section.href} className="inline-block mt-8 w-full">
                    <Button variant="outline" className="w-full border-white/10 text-[10px] uppercase tracking-widest font-headline h-12 group-hover:border-primary/50">
                      Open {section.title}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section className="pt-12 border-t border-white/5 reveal-on-scroll">
          <div className="bg-white/5 p-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2">
              <h3 className="font-headline text-lg uppercase">System Integrity</h3>
              <p className="text-sm text-muted-foreground font-body">All changes are reflected on the live architectural site immediately upon commitment.</p>
            </div>
            <Link href="/contact">
              <Button className="bg-transparent border border-white/20 text-white hover:bg-white hover:text-black transition-all uppercase font-headline text-xs tracking-widest px-8 h-12">
                <Mail className="w-4 h-4 mr-2" /> Technical Support
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
