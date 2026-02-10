
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from "@/firebase";
import { updatePassword, updateProfile } from "firebase/auth";
import { doc, collection } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { 
  Shield, 
  Key, 
  User as UserIcon, 
  Save, 
  ArrowLeft, 
  ExternalLink, 
  ShieldCheck, 
  Loader2,
  Users
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export default function UserManagement() {
  useScrollReveal();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Profile data in Firestore
  const userProfileRef = useMemoFirebase(() => user ? doc(db, "users", user.uid) : null, [db, user]);
  const { data: profile } = useDoc(userProfileRef);

  // Directory of all registered profiles
  const usersRef = useMemoFirebase(() => collection(db, "users"), [db]);
  const { data: userDirectory } = useCollection(usersRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
    if (user) {
      setDisplayName(user.displayName || "");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    
    try {
      if (displayName !== user.displayName) {
        await updateProfile(user, { displayName });
        if (userProfileRef) {
          setDocumentNonBlocking(userProfileRef, { 
            displayName, 
            email: user.email,
            updatedAt: new Date().toISOString()
          }, { merge: true });
        }
      }

      if (newPassword) {
        await updatePassword(user, newPassword);
        setNewPassword("");
      }

      toast({
        title: "Profile Updated",
        description: "Your administrative credentials have been secured.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message || "Could not update credentials. Re-authentication may be required.",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        
        <header className="space-y-2 reveal-on-scroll">
          <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="w-3 h-3" /> Back to Dashboard
          </Link>
          <h1 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter">Access Management</h1>
          <p className="text-muted-foreground text-sm mt-2">Manage your administrative session and studio team.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Current User Profile */}
          <section className="lg:col-span-7 space-y-6 reveal-on-scroll">
            <Card className="bg-card border-white/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <CardHeader>
                <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                  <ShieldCheck className="w-4 h-4" /> My Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Admin Display Name</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-3 w-4 h-4 text-white/20" />
                      <Input 
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="bg-transparent border-white/10 pl-10 h-12 font-headline uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Email Address (Read-only)</Label>
                    <Input 
                      value={user.email || ""}
                      readOnly
                      className="bg-white/5 border-white/10 h-12 text-muted-foreground cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Change Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-3 w-4 h-4 text-white/20" />
                      <Input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="LEAVE BLANK TO KEEP CURRENT"
                        className="bg-transparent border-white/10 pl-10 h-12"
                      />
                    </div>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-widest mt-2">
                      Minimum 6 characters required for encryption.
                    </p>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isUpdating}
                    className="w-full bg-white text-black hover:bg-primary hover:text-white h-12 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all"
                  >
                    {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4 mr-2" /> Commit Profile Changes</>}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 border-dashed">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-3 text-red-500">
                  <Shield className="w-5 h-5" />
                  <h3 className="font-headline text-sm uppercase tracking-widest">Team Registration</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  For maximum security, adding new administrative logins or permanently deleting accounts must be performed directly within the <strong>Firebase Console</strong>. This prevents unauthorized studio takeovers.
                </p>
                <Button asChild variant="outline" className="w-full border-white/10 text-[10px] uppercase tracking-widest h-12">
                  <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-2" /> Open Firebase Auth Console
                  </a>
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* User Directory / Access Log */}
          <section className="lg:col-span-5 space-y-6 reveal-on-scroll">
            <h2 className="font-headline text-xs uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
              <Users className="w-3 h-3" /> User Directory
            </h2>
            <div className="space-y-4">
              {userDirectory?.map((u) => (
                <div key={u.id} className="p-4 bg-white/5 border border-white/5 flex justify-between items-center group">
                  <div>
                    <h4 className="font-headline text-xs uppercase tracking-widest">{u.displayName || "Anonymous Admin"}</h4>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-widest mt-1">{u.email}</p>
                  </div>
                  {u.id === user.uid && (
                    <span className="text-[8px] uppercase tracking-widest bg-primary/20 text-primary px-2 py-1">Current Session</span>
                  )}
                </div>
              ))}
              {(!userDirectory || userDirectory.length === 0) && (
                <p className="text-[10px] text-muted-foreground italic">No other administrative profiles indexed.</p>
              )}
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
