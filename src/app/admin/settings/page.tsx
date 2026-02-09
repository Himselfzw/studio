
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Save, Globe, Instagram, Linkedin, Facebook, Pointer as Pinterest, Mail, Phone, MapPin, Clock } from "lucide-react";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export default function SettingsAdmin() {
  const db = useFirestore();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const [form, setForm] = useState({
    footerAbout: "",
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
    setDocumentNonBlocking(configRef, form, { merge: true });
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="font-headline text-3xl uppercase tracking-tight">Global Settings</h1>
            <p className="text-muted-foreground text-sm">Manage site-wide info, social links, and brand messaging.</p>
          </div>
          <Button onClick={handleSave} className="bg-primary text-white font-headline text-xs uppercase tracking-widest">
            <Save className="w-4 h-4 mr-2" /> Save Global Settings
          </Button>
        </header>

        <section className="space-y-8">
          {/* Brand & Footer */}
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

          {/* Contact Details */}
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
                  placeholder="studio@yaso.com"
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
                  placeholder="+44 20 1234 5678"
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
                  placeholder="123 Architectural Lane, London, UK"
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
                  placeholder="Mon-Fri: 10am - 6pm, Sat: By Appointment"
                  className="bg-transparent border-white/10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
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
                  placeholder="https://instagram.com/your-brand"
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Pinterest className="w-3 h-3" /> Pinterest
                </label>
                <Input 
                  value={form.pinterest} 
                  onChange={(e) => setForm({...form, pinterest: e.target.value})}
                  placeholder="https://pinterest.com/your-brand"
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
                  placeholder="https://linkedin.com/company/your-brand"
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
                  placeholder="https://facebook.com/your-brand"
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
