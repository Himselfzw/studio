
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useCollection, useMemoFirebase, useUser, useAuth } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, Save, ArrowLeft, Lock, Unlock } from "lucide-react";
import Link from "next/link";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function BespokeAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();
  
  const bespokeRef = useMemoFirebase(() => doc(db, "bespokePages", "main"), [db]);
  const { data: bespokeData } = useDoc(bespokeRef);
  
  const stepsRef = useMemoFirebase(() => collection(db, "bespokePages", "main", "steps"), [db]);
  const { data: steps } = useCollection(stepsRef);

  const [form, setForm] = useState({
    heroTitle: "",
    heroDescription: "",
    imageUrl: ""
  });

  useEffect(() => {
    if (bespokeData) {
      setForm({
        heroTitle: bespokeData.heroTitle || "",
        heroDescription: bespokeData.heroDescription || "",
        imageUrl: bespokeData.imageUrl || ""
      });
    }
  }, [bespokeData]);

  const handleSaveMain = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to save." });
      return;
    }
    setDocumentNonBlocking(bespokeRef, { ...form, id: "main" }, { merge: true });
    toast({ title: "Workshop Updated", description: "Your bespoke page content has been saved." });
  };

  const handleAddStep = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to add steps." });
      return;
    }
    addDocumentNonBlocking(stepsRef, {
      title: "New Step",
      description: "Step description goes here...",
      order: (steps?.length || 0) + 1
    });
  };

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        
        {!user && (
          <div className="bg-primary/10 border border-primary/20 p-6 flex items-center justify-between reveal-on-scroll">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-primary" />
              <p className="text-sm font-headline uppercase tracking-widest">Admin session required to save changes</p>
            </div>
            <Button onClick={handleLogin} className="bg-white text-black hover:bg-primary hover:text-white uppercase text-[10px] tracking-widest h-10 px-6">
              Start Session
            </Button>
          </div>
        )}

        {user && (
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
            <Unlock className="w-3 h-3" />
            <span>Authenticated Management Session Active</span>
          </div>
        )}

        <header className="flex justify-between items-end reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Back to Dashboard
            </Link>
            <h1 className="font-headline text-3xl uppercase">Admin: Bespoke</h1>
            <p className="text-muted-foreground text-sm">Manage your custom commission process and landing content.</p>
          </div>
          <Button onClick={handleSaveMain} className="bg-primary text-white">
            <Save className="w-4 h-4 mr-2" /> Save Content
          </Button>
        </header>

        <section className="space-y-8 reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest">Page Header</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Hero Title</label>
                <Input 
                  value={form.heroTitle} 
                  onChange={(e) => setForm({...form, heroTitle: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Hero Image URL</label>
                <Input 
                  value={form.imageUrl} 
                  onChange={(e) => setForm({...form, imageUrl: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Hero Description</label>
                <Textarea 
                  value={form.heroDescription} 
                  onChange={(e) => setForm({...form, heroDescription: e.target.value})}
                  className="bg-transparent border-white/10 min-h-[120px]"
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-headline text-xl uppercase">Design Process Steps</h2>
              <Button onClick={handleAddStep} variant="outline" className="border-white/10">
                <Plus className="w-4 h-4 mr-2" /> Add Step
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {steps?.sort((a,b) => a.order - b.order).map((step) => (
                <Card key={step.id} className="bg-card border-white/10 reveal-on-scroll">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between gap-4">
                       <Input 
                        value={step.title} 
                        onChange={(e) => {
                          if (!user) return;
                          setDocumentNonBlocking(doc(db, "bespokePages", "main", "steps", step.id), { title: e.target.value }, { merge: true });
                        }}
                        className="h-10 text-lg font-headline uppercase bg-transparent border-white/5"
                      />
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="shrink-0"
                        onClick={() => {
                          if (!user) return;
                          if(confirm("Remove this step?")) {
                            deleteDocumentNonBlocking(doc(db, "bespokePages", "main", "steps", step.id));
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <Textarea 
                      value={step.description} 
                      onChange={(e) => {
                        if (!user) return;
                        setDocumentNonBlocking(doc(db, "bespokePages", "main", "steps", step.id), { description: e.target.value }, { merge: true });
                      }}
                      className="bg-transparent border-white/5 min-h-[80px]"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
