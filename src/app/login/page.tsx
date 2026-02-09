
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser } from "@/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Key, ShieldCheck, UserPlus, LogIn, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { toast } from "@/hooks/use-toast";

export default function LoginPage() {
  useScrollReveal();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Redirect once authenticated
    if (user && !isUserLoading) {
      router.push("/admin");
    }
  }, [user, isUserLoading, router]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsProcessing(true);

    const authPromise = isSignUp 
      ? createUserWithEmailAndPassword(auth, email, password)
      : signInWithEmailAndPassword(auth, email, password);

    // Non-blocking: We don't 'await' here. 
    // The redirect is handled by the useEffect watching the 'user' state.
    authPromise
      .then(() => {
        toast({
          title: isSignUp ? "Account Established" : "Session Verified",
          description: "Transitioning to studio management suite...",
        });
      })
      .catch((error: any) => {
        setIsProcessing(false);
        let message = "The studio was unable to verify your credentials.";
        
        if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
          message = "Invalid credentials. If this is your first session, please use the 'Create Account' option.";
        } else if (error.code === "auth/email-already-in-use") {
          message = "This email is already registered. Please sign in instead.";
        } else if (error.code === "auth/weak-password") {
          message = "Password requirements not met. Please use a stronger sequence.";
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
            <div className="inline-flex p-3 bg-primary/10 rounded-full mb-6 border border-primary/20">
              {isProcessing ? (
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
              ) : (
                <Lock className="w-6 h-6 text-primary" />
              )}
            </div>
            <h1 className="font-headline text-4xl uppercase tracking-tighter mb-2">Management Portal</h1>
            <p className="text-muted-foreground text-[10px] uppercase tracking-[0.4em] font-headline">
              {isSignUp ? "Register Studio Credentials" : "Studio Authentication Required"}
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
                  placeholder="admin@yaso.studio"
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
                  placeholder="y@s0zaGr8"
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
                    isSignUp ? "Establish Studio Account" : "Authenticate Session"
                  )}
                </Button>

                <Button 
                  type="button"
                  variant="ghost"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="w-full text-[9px] uppercase tracking-widest text-muted-foreground hover:text-white"
                >
                  {isSignUp ? (
                    <><LogIn className="w-3 h-3 mr-2" /> Return to Sign In</>
                  ) : (
                    <><UserPlus className="w-3 h-3 mr-2" /> First time? Create Account</>
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest leading-relaxed">
                {isSignUp 
                  ? "Register your studio credentials to begin management." 
                  : "Enter your authorized credentials to unlock administrative access."}
              </p>
            </div>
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
