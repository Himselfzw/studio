
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Key, ShieldCheck, LogIn, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { toast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { doc } from "firebase/firestore";

export default function LoginPage() {
  useScrollReveal();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const logoMediaRef = useMemoFirebase(() => config?.logoMediaId ? doc(db, "media", config.logoMediaId) : null, [db, config?.logoMediaId]);
  const { data: logoMedia } = useDoc(logoMediaRef);

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/admin");
    }
  }, [user, isUserLoading, router]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsProcessing(true);

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast({
          title: "Session Verified",
          description: "Transitioning to studio management suite...",
        });
      })
      .catch((error: any) => {
        setIsProcessing(false);
        let message = "The studio was unable to verify your credentials.";
        
        if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
          message = "Invalid credentials. If you require access, please contact the lead administrator.";
        } else if (error.code === "auth/too-many-requests") {
          message = "Too many failed attempts. Access has been temporarily throttled for security.";
        }

        toast({
          variant: "destructive",
          title: "Authentication Fault",
          description: message,
        });
      });
  };

  return (
    <main className="min-h-screen bg-black text-foreground selection:bg-primary/30">
      <Navigation />
      
      <section className="pt-48 pb-32 px-8 flex items-center justify-center">
        <div className="w-full max-w-md reveal-on-scroll">
          <div className="text-center mb-12">
            <Logo variant="hero" src={logoMedia?.fileUrl} className="mb-8" />
            <h1 className="font-headline text-3xl uppercase tracking-tighter mb-2">Management Portal</h1>
            <p className="text-muted-foreground text-[10px] uppercase tracking-[0.4em] font-headline">
              Studio Authentication Required
            </p>
          </div>

          <div className="bg-card border border-white/10 p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
            
            <form onSubmit={handleAuth} className="space-y-8">
              <div className="space-y-3">
                <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <Mail className="w-3 h-3" /> Email Address
                </Label>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL"
                  className="w-full bg-transparent border-b border-white/10 h-12 rounded-none focus:outline-none focus:border-primary font-body text-sm transition-colors"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <Key className="w-3 h-3" /> Studio Password
                </Label>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="PASSWORD"
                  className="w-full bg-transparent border-b border-white/10 h-12 rounded-none focus:outline-none focus:border-primary font-body text-sm transition-colors"
                  required
                />
              </div>
              
              <div className="space-y-4 pt-4">
                <Button 
                  type="submit" 
                  disabled={isProcessing}
                  className="w-full bg-white text-black hover:bg-primary hover:text-white h-14 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all duration-500"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    "Authenticate Session"
                  )}
                </Button>
                
                <p className="text-[9px] uppercase tracking-[0.2em] text-center text-muted-foreground mt-4">
                  Account creation is restricted to authorized administrators.
                </p>
              </div>
            </form>
          </div>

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
