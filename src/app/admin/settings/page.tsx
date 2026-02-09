
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useMemoFirebase, useUser, useAuth } from "@/firebase";
import { doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Save, Globe, Instagram, Linkedin, Facebook, Mail, Phone, MapPin, Clock, Lock, Unlock, MessageCircle } from "lucide-react";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Custom Pinterest SVG
const PinterestIcon = (props: any) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 22c.666-3.333 2.333-11 2.333-11S9.5 9.5 9.5 8.1c0-2.26 1.31-3.95 2.94-3.95 1.39 0 2.06 1.04 2.06 2.29 0 1.4-.89 3.48-1.35 5.42-.38 1.62.81 2.94 2.41 2.94 2.89 0 5.11-3.05 5.11-7.44 0-3.89-2.8-6.61-6.79-6.61-4.63 0-7.35 3.47-7.35 7.06 0 1.4.54 2.9 1.21 3.71.13.16.15.3.11.47l-.46 1.86c-.07.3-.24.36-.55.22C5.07 11.23 4 9.17 4 6.94 4 3.03 7.15 0 12.35 0 16.5 0 19.67 2.96 19.67 6.93c0 4.12-2.6 7.44-6.2 7.44-1.21 0-2.35-.63-2.74-1.37l-.74 2.84c-.27 1.04-1 2.34-1.5 3.16" />
  </svg>
);

export default function SettingsAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const [form, setForm] = useState({
    footerAbout: "",
    whatsappNumber: "",
    instagram: "",
    pinterest: "",
    linkedin: "",
    facebook: "",
    studioEmail: "",
    studioPhone: "",
    studioAddress: "",
    studioHours: ""
  });

  useEffect(() => {
    if (config) {
      setForm({
        footerAbout: config.footerAbout || "",
        whatsappNumber: config.whatsappNumber || "",
        instagram: config.instagram || "",
        pinterest: config.pinterest || "",
        linkedin: config.linkedin || "",
        facebook: config.facebook || "",
        studioEmail: config.studioEmail || "",
        studioPhone: config.studioPhone || "",
        studioAddress: config.studioAddress || "",
        studioHours: config.studioHours || ""
      });
    }
  }, [config]);

  const handleSave = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to save settings." });
      return;
    }
    setDocumentNonBlocking(configRef, form, { merge: true });
    toast({ title: "Settings Saved", description: "Global configuration has been updated." });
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
            <span>Authenticated System Management Active</span>
          </div>
        )}

        <header className="flex justify-between items-end reveal-on-scroll">
          <div>
            <h1 className="font-headline text-3xl uppercase tracking-tight">Global Settings</h1>
            <p className="text-muted-foreground text-sm">Manage site-wide info, social links, and brand messaging.</p>
          </div>
          <Button onClick={handleSave} className="bg-primary text-white font-headline text-xs uppercase tracking-widest h-12 px-8">
            <Save className="w-4 h-4 mr-2" /> Commit Settings
          </Button>
        </header>

        <section className="space-y-8 reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-[0.3em] flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" /> Brand & Footer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Footer About Text</label>
                <Textarea 
                  value={form.footerAbout} 
                  onChange={(e) => setForm({...form, footerAbout: e.target.value})}
                  placeholder="The short brand description that appears in your footer."
                  className="bg-transparent border-white/10 min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-[0.3em] flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" /> Studio Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">WhatsApp Business Number</label>
                <Input 
                  value={form.whatsappNumber} 
                  onChange={(e) => setForm({...form, whatsappNumber: e.target.value.replace(/\D/g, '')})}
                  placeholder="e.g., 442079460123 (Digits only, including country code)"
                  className="bg-transparent border-white/10 h-12"
                />
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest">This number receives the curated catalogues from customers.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-[0.3em] flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" /> Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Mail className="w-3 h-3" /> Public Email
                </label>
                <Input 
                  value={form.studioEmail} 
                  onChange={(e) => setForm({...form, studioEmail: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Phone className="w-3 h-3" /> Studio Phone
                </label>
                <Input 
                  value={form.studioPhone} 
                  onChange={(e) => setForm({...form, studioPhone: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Studio Address
                </label>
                <Input 
                  value={form.studioAddress} 
                  onChange={(e) => setForm({...form, studioAddress: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Clock className="w-3 h-3" /> Opening Hours
                </label>
                <Input 
                  value={form.studioHours} 
                  onChange={(e) => setForm({...form, studioHours: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-[0.3em]">Social Media Profiles</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Instagram className="w-3 h-3" /> Instagram
                </label>
                <Input 
                  value={form.instagram} 
                  onChange={(e) => setForm({...form, instagram: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <PinterestIcon className="w-3 h-3" /> Pinterest
                </label>
                <Input 
                  value={form.pinterest} 
                  onChange={(e) => setForm({...form, pinterest: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </label>
                <Input 
                  value={form.linkedin} 
                  onChange={(e) => setForm({...form, linkedin: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Facebook className="w-3 h-3" /> Facebook
                </label>
                <Input 
                  value={form.facebook} 
                  onChange={(e) => setForm({...form, facebook: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
