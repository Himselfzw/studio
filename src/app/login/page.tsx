
"use client";

import { useState } from "react";
import { useAuth, useUser } from "@/firebase";
import { initiateEmailSignIn, initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Key, UserCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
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
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />
      
      <section className="pt-48 pb-32 px-8 flex items-center justify-center">
        <div className="w-full max-w-md reveal-on-scroll">
          <div className="text-center mb-12">
            <div className="inline-flex p-3 bg-primary/10 rounded-full mb-6 border border-primary/20">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h1 className="font-headline text-4xl uppercase tracking-tighter mb-2">Management Portal</h1>
            <p className="text-muted-foreground text-sm uppercase tracking-widest font-headline">Studio Authentication Required</p>
          </div>

          <Card className="bg-card border-white/10 rounded-none shadow-2xl">
            <CardHeader className="border-b border-white/5 pb-8">
              <div className="flex gap-4">
                <button 
                  onClick={() => setMode('email')}
                  className={`flex-1 pb-2 text-[10px] uppercase tracking-[0.3em] font-headline transition-all border-b ${mode === 'email' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
                >
                  Credentials
                </button>
                <button 
                  onClick={() => setMode('anonymous')}
                  className={`flex-1 pb-2 text-[10px] uppercase tracking-[0.3em] font-headline transition-all border-b ${mode === 'anonymous' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
                >
                  Quick Access
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              {mode === 'email' ? (
                <form onSubmit={handleEmailLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Mail className="w-3 h-3" /> Email Address
                    </Label>
                    <Input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@yaso.com"
                      className="bg-transparent border-white/10 h-12 rounded-none focus-visible:ring-primary"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Key className="w-3 h-3" /> Secure Key
                    </Label>
                    <Input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="bg-transparent border-white/10 h-12 rounded-none focus-visible:ring-primary"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-white text-black hover:bg-primary hover:text-white h-14 rounded-none font-headline text-xs uppercase tracking-[0.3em] transition-all duration-500">
                    Authenticate Session
                  </Button>
                </form>
              ) : (
                <div className="space-y-8 py-4">
                  <div className="text-center space-y-4">
                    <UserCircle className="w-12 h-12 text-primary/20 mx-auto" />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Initialize an anonymous administrative session. Ideal for quick content updates and development testing.
                    </p>
                  </div>
                  <Button onClick={handleAnonymousLogin} className="w-full bg-transparent border border-white/20 text-white hover:bg-white hover:text-black h-14 rounded-none font-headline text-xs uppercase tracking-[0.3em] transition-all duration-500">
                    Start Guest Session <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="mt-12 flex items-center justify-center gap-6 text-[9px] uppercase tracking-[0.4em] text-white/20 font-headline">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3 h-3" />
              <span>AES-256 Encrypted</span>
            </div>
            <div className="w-1 h-1 bg-white/10 rounded-full" />
            <span>Studio Only</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
