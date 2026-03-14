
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
  ArrowRight,
  LayoutDashboard,
  Unlock,
  LogOut,
  Loader2,
  Shield,
  Image as ImageIcon,
  BookOpen,
  BarChart3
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
      title: "Catalogue Manager",
      description: "Manage pieces, values, and categories.",
      icon: Package,
      href: "/admin/products",
      color: "text-blue-500"
    },
    {
      title: "Media Assets",
      description: "Manage images, videos, and global assets.",
      icon: ImageIcon,
      href: "/admin/media",
      color: "text-emerald-500"
    },
    {
      title: "Studio Insights",
      description: "Visual heatmap and inquiry analytics.",
      icon: BarChart3,
      href: "/admin/analytics",
      color: "text-cyan-500"
    },
    {
      title: "Studio Journal",
      description: "Create and manage studio records and updates.",
      icon: BookOpen,
      href: "/admin/journal",
      color: "text-amber-500"
    },
    {
      title: "Bespoke Workshop",
      description: "Manage commission steps and content.",
      icon: Hammer,
      href: "/admin/bespoke",
      color: "text-orange-500"
    },
    {
      title: "About Studio",
      description: "Update studio story and team profiles.",
      icon: Info,
      href: "/admin/about",
      color: "text-green-500"
    },
    {
      title: "Global Config",
      description: "Manage site-wide text, contacts, and social.",
      icon: Settings,
      href: "/admin/settings",
      color: "text-purple-500"
    },
    {
      title: "Access Management",
      description: "Security and administrative profiles.",
      icon: Shield,
      href: "/admin/users",
      color: "text-red-500"
    }
  ];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-12">
        
        <div className="flex justify-between items-center reveal-on-scroll">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500">
            <Unlock className="w-3 h-3" />
            <span>Authenticated Administrative Session</span>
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
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter leading-none">Management Dashboard</h1>
          <p className="text-muted-foreground font-body mt-6 max-w-2xl text-lg leading-relaxed">
            Welcome to the Yaso administrative suite. Control your studio's digital legacy and architectural narrative from this secure workspace.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <CardTitle className="font-headline text-xl uppercase tracking-tight mt-6">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-xs font-body leading-relaxed mb-6">
                    {section.description}
                  </p>
                  <Link href={section.href} className="inline-block w-full">
                    <Button variant="outline" className="w-full border-white/10 text-[9px] uppercase tracking-widest font-headline h-10 group-hover:border-primary/50">
                      Access {section.title}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}
