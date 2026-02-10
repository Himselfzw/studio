
"use client";

import { useEffect } from "react";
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
  Unlock,
  LogOut,
  Loader2,
  Users,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  useScrollReveal();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const handleLogout = () => {
    signOut(auth);
  };

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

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
        
        <div className="flex justify-between items-center reveal-on-scroll">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500">
            <Unlock className="w-3 h-3" />
            <span>Authenticated Management Session Active</span>
          </div>
          <Button onClick={handleLogout} variant="ghost" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-red-500">
            <LogOut className="w-3 h-3 mr-2" /> End Session
          </Button>
        </div>

        <header className="reveal-on-scroll">
          <div className="flex items-center gap-3 text-primary mb-4">
            <LayoutDashboard className="w-6 h-6" />
            <span className="font-headline text-xs uppercase tracking-[0.4em]">Control Center</span>
          </div>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter">Studio Dashboard</h1>
          <p className="text-muted-foreground font-body mt-4 max-w-2xl text-lg">
            Welcome to your management suite. Public registration is disabled; all administrative access is now managed internally.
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
          
          {/* User Management Info Card */}
          <Card className="bg-card border-white/10 md:col-span-2 reveal-on-scroll border-dashed border-primary/20">
            <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline text-xl uppercase tracking-tight">Access Control</h3>
                  <p className="text-muted-foreground text-sm font-body max-w-md">
                    To maintain maximum security, new administrative accounts must be created directly in the <strong>Firebase Console</strong>. Public signup is strictly disabled.
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" className="border-white/10 text-[10px] uppercase tracking-widest h-12 px-8">
                <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-3 h-3 mr-2" /> Open Firebase Console
                </a>
              </Button>
            </CardContent>
          </Card>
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
