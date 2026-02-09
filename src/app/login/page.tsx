
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser } from "@/firebase";
import { initiateEmailSignIn, initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Key, UserCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function LoginPage() {
  useScrollReveal();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<'email' | 'anonymous'>('email');

  // Redirect to admin if already logged in
  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/admin");
    }
  }, [user, isUserLoading, router]);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    initiateEmailSignIn(auth, email, password);
  };

  const handleAnonymousLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  return (
    <main className="min-h-screen bg-black text-foreground selection:bg-primary/30">
      <Navigation />
      
      <section className="pt-48 pb-32 px-8 flex items-center justify-center">
        <div className="w-full max-w-md reveal-on-scroll">
          <div className="text-center mb-12">
            <div className="inline-flex p-3 bg-primary/10 rounded-full mb-6 border border-primary/20">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h1 className="font-headline text-4xl uppercase tracking-tighter mb-2">Management Portal</h1>
            <p className="text-muted-foreground text-[10px] uppercase tracking-[0.4em] font-headline">Studio Authentication Required</p>
          </div>

          <Card className="bg-card border-white/10 rounded-none shadow-2xl overflow-hidden">
            <CardHeader className="p-0 border-b border-white/5">
              <div className="flex">
                <button 
                  onClick={() => setMode('email')}
                  className={`flex-1 py-6 text-[10px] uppercase tracking-[0.3em] font-headline transition-all relative ${mode === 'email' ? 'text-primary' : 'text-muted-foreground hover:text-white bg-white/5'}`}
                >
                  Credentials
                  {mode === 'email' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
                <button 
                  onClick={() => setMode('anonymous')}
                  className={`flex-1 py-6 text-[10px] uppercase tracking-[0.3em] font-headline transition-all relative ${mode === 'anonymous' ? 'text-primary' : 'text-muted-foreground hover:text-white bg-white/5'}`}
                >
                  Quick Access
                  {mode === 'anonymous' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-10 pb-12 px-10">
              {mode === 'email' ? (
                <form onSubmit={handleEmailLogin} className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                      <Mail className="w-3 h-3" /> Email Address
                    </Label>
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@yaso.studio"
                      className="w-full bg-transparent border-b border-white/10 h-12 rounded-none focus:outline-none focus:border-primary font-body text-sm transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                      <Key className="w-3 h-3" /> Secure Key
                    </Label>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent border-b border-white/10 h-12 rounded-none focus:outline-none focus:border-primary font-body text-sm transition-colors"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-white text-black hover:bg-primary hover:text-white h-14 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all duration-500 mt-4">
                    Authenticate Session
                  </Button>
                </form>
              ) : (
                <div className="space-y-8 py-4">
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto border border-primary/10">
                       <UserCircle className="w-8 h-8 text-primary/40" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-body max-w-[240px] mx-auto">
                      Initialize an anonymous session for rapid content updates and workshop management.
                    </p>
                  </div>
                  <Button onClick={handleAnonymousLogin} className="w-full bg-transparent border border-white/20 text-white hover:bg-white hover:text-black h-14 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all duration-500">
                    Start Guest Session <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="mt-16 flex items-center justify-center gap-8 text-[9px] uppercase tracking-[0.4em] text-white/10 font-headline">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3 h-3" />
              <span>AES-256 Encrypted</span>
            </div>
            <div className="w-1.5 h-1.5 bg-white/5 rounded-full" />
            <span>Studio Only</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
