
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useMemoFirebase, useUser, useCollection } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Save, 
  Globe, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Unlock, 
  MessageCircle, 
  Loader2, 
  ArrowLeft,
  Layout,
  Hammer,
  Image as ImageIcon
} from "lucide-react";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SettingsAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const configRef = useMemoFirebase(() => doc(db, "config", "site"), [db]);
  const { data: config } = useDoc(configRef);

  const mediaRef = useMemoFirebase(() => collection(db, "media"), [db]);
  const { data: mediaItems } = useCollection(mediaRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const [form, setForm] = useState({
    footerAbout: "",
    whatsappNumber: "",
    instagram: "",
    studioEmail: "",
    studioPhone: "",
    studioAddress: "",
    studioHours: "",
    heroMediaId: "",
    heroThumbId: "",
    logoMediaId: "",
    materialSilverMediaId: "",
    materialGoldPlatedMediaId: "",
    materialMoissaniteMediaId: "",
    materialZirconiaMediaId: "",
    customCollectionsMediaId: ""
  });

  useEffect(() => {
    if (config) {
      setForm({
        footerAbout: config.footerAbout || "",
        whatsappNumber: config.whatsappNumber || "",
        instagram: config.instagram || "",
        studioEmail: config.studioEmail || "",
        studioPhone: config.studioPhone || "",
        studioAddress: config.studioAddress || "",
        studioHours: config.studioHours || "",
        heroMediaId: config.heroMediaId || "",
        heroThumbId: config.heroThumbId || "",
        logoMediaId: config.logoMediaId || "",
        materialSilverMediaId: config.materialSilverMediaId || "",
        materialGoldPlatedMediaId: config.materialGoldPlatedMediaId || "",
        materialMoissaniteMediaId: config.materialMoissaniteMediaId || "",
        materialZirconiaMediaId: config.materialZirconiaMediaId || "",
        customCollectionsMediaId: config.customCollectionsMediaId || ""
      });
    }
  }, [config]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const handleSave = () => {
    setDocumentNonBlocking(configRef, form, { merge: true });
    toast({ title: "Configuration Commited", description: "Global studio settings have been updated." });
  };

  const MediaSelector = ({ label, value, onChange, categoryFilter }: any) => {
    // Robust filtering to remove "ghost" or broken assets
    const filtered = (mediaItems || [])
      .filter(m => m.id && m.fileName && m.fileUrl)
      .filter(m => categoryFilter === 'all' || m.category === categoryFilter)
      .sort((a, b) => a.fileName.localeCompare(b.fileName));
      
    return (
      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</label>
        <Select value={value || "none"} onValueChange={(v) => onChange(v === 'none' ? "" : v)}>
          <SelectTrigger className="bg-transparent border-white/10 h-12">
            <SelectValue placeholder="Select Asset from Gallery" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None / Default</SelectItem>
            {filtered.map(m => (
              <SelectItem key={m.id} value={m.id}>{m.fileName}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
          <Unlock className="w-3 h-3" />
          <span>Authenticated System Configuration Active</span>
        </div>

        <header className="flex justify-between items-end reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
            <h1 className="font-headline text-4xl uppercase tracking-tighter">Global Settings</h1>
            <p className="text-muted-foreground text-sm">Manage studio-wide configuration and architectural assets.</p>
          </div>
          <Button onClick={handleSave} className="bg-primary text-white font-headline text-xs uppercase tracking-widest h-12 px-8">
            <Save className="w-4 h-4 mr-2" /> Commit Changes
          </Button>
        </header>

        <section className="space-y-6 reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                <Globe className="w-4 h-4" /> Narrative & Branding
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MediaSelector 
                  label="Studio Logo" 
                  value={form.logoMediaId} 
                  onChange={(v: string) => setForm({...form, logoMediaId: v})}
                  categoryFilter="all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Footer Brand Text</label>
                <Textarea 
                  value={form.footerAbout} 
                  onChange={(e) => setForm({...form, footerAbout: e.target.value})}
                  className="bg-transparent border-white/10 min-h-[120px] leading-relaxed"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                <Layout className="w-4 h-4" /> Hero Experience
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MediaSelector 
                label="Hero Media (Video/Image)" 
                value={form.heroMediaId} 
                onChange={(v: string) => setForm({...form, heroMediaId: v})}
                categoryFilter="all"
              />
              <MediaSelector 
                label="Hero Background/Thumb" 
                value={form.heroThumbId} 
                onChange={(v: string) => setForm({...form, heroThumbId: v})}
                categoryFilter="all"
              />
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                <Hammer className="w-4 h-4" /> Boutique Materiality
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MediaSelector 
                label="Sterling Silver 925" 
                value={form.materialSilverMediaId} 
                onChange={(v: string) => setForm({...form, materialSilverMediaId: v})}
                categoryFilter="all"
              />
              <MediaSelector 
                label="Gold Plated Asset" 
                value={form.materialGoldPlatedMediaId} 
                onChange={(v: string) => setForm({...form, materialGoldPlatedMediaId: v})}
                categoryFilter="all"
              />
              <MediaSelector 
                label="Moissanite Diamond" 
                value={form.materialMoissaniteMediaId} 
                onChange={(v: string) => setForm({...form, materialMoissaniteMediaId: v})}
                categoryFilter="all"
              />
              <MediaSelector 
                label="Cubic Zirconia Asset" 
                value={form.materialZirconiaMediaId} 
                onChange={(v: string) => setForm({...form, materialZirconiaMediaId: v})}
                categoryFilter="all"
              />
              <div className="md:col-span-2">
                <MediaSelector 
                  label="Custom Collections Hero" 
                  value={form.customCollectionsMediaId} 
                  onChange={(v: string) => setForm({...form, customCollectionsMediaId: v})}
                  categoryFilter="all"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                <MessageCircle className="w-4 h-4" /> Studio Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">WhatsApp Business Number</label>
                <Input 
                  value={form.whatsappNumber} 
                  onChange={(e) => setForm({...form, whatsappNumber: e.target.value.replace(/\D/g, '')})}
                  placeholder="e.g., 263778636520"
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Instagram URL</label>
                <Input 
                  value={form.instagram} 
                  onChange={(e) => setForm({...form, instagram: e.target.value})}
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] flex items-center gap-2 text-primary">
                <Mail className="w-4 h-4" /> Contact & Studio Info
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Public Studio Email</label>
                <Input 
                  value={form.studioEmail} 
                  onChange={(e) => setForm({...form, studioEmail: e.target.value})}
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Studio Phone</label>
                <Input 
                  value={form.studioPhone} 
                  onChange={(e) => setForm({...form, studioPhone: e.target.value})}
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Studio Address</label>
                <Input 
                  value={form.studioAddress} 
                  onChange={(e) => setForm({...form, studioAddress: e.target.value})}
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Opening Hours</label>
                <Input 
                  value={form.studioHours} 
                  onChange={(e) => setForm({...form, studioHours: e.target.value})}
                  className="bg-transparent border-white/10 h-12"
                />
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
