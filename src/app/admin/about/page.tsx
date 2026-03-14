
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, Save, Unlock, Upload, Loader2, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AboutAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  const aboutDocRef = useMemoFirebase(() => doc(db, "aboutPages", "main"), [db]);
  const { data: aboutData } = useDoc(aboutDocRef);
  
  const teamRef = useMemoFirebase(() => collection(db, "aboutPages", "main", "teamMembers"), [db]);
  const { data: teamMembers } = useCollection(teamRef);

  const mediaRef = useMemoFirebase(() => collection(db, "media"), [db]);
  const { data: mediaItems } = useCollection(mediaRef);

  const [isInitialized, setIsInitialized] = useState(false);
  const [form, setForm] = useState({
    title: "",
    content: "",
    missionStatement: "",
    imageUrl: "",
    mediaId: ""
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (aboutData && !isInitialized) {
      setForm({
        title: aboutData.title || "",
        content: aboutData.content || "",
        missionStatement: aboutData.missionStatement || "",
        imageUrl: aboutData.imageUrl || "",
        mediaId: aboutData.mediaId || ""
      });
      setIsInitialized(true);
    }
  }, [aboutData, isInitialized]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const compressImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'member', memberId?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const compressedBase64 = await compressImage(reader.result as string);
          if (type === 'hero') {
            setForm({ ...form, imageUrl: compressedBase64, mediaId: "" });
          } else if (memberId) {
            handleUpdateMember(memberId, 'imageUrl', compressedBase64);
          }
          toast({ title: "Visual Optimized", description: "Scaled for studio administrative performance." });
        } catch (error) {
          toast({ variant: "destructive", title: "Optimization Failed" });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAbout = () => {
    setDocumentNonBlocking(aboutDocRef, { ...form }, { merge: true });
    toast({ title: "Changes Committed", description: "Your studio story has been updated." });
  };

  const handleAddMember = () => {
    addDocumentNonBlocking(teamRef, {
      name: "New Team Member",
      title: "Design Specialist",
      bio: "A brief professional biography...",
      imageUrl: "https://picsum.photos/seed/newmember/400/600",
      createdAt: new Date().toISOString()
    });
    toast({ title: "Member Added", description: "A new placeholder has been added to the collective." });
  };

  const handleDeleteMember = (id: string) => {
    if (confirm("Permanently remove this team member?")) {
      deleteDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", id));
      toast({ title: "Member Removed", description: "The profile has been deleted." });
    }
  };

  const handleUpdateMember = (id: string, field: string, value: any) => {
    updateDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", id), { [field]: value });
  };

  const sortedMembers = teamMembers ? [...teamMembers].sort((a, b) => 
    (a.createdAt || "").localeCompare(b.createdAt || "")
  ) : [];

  // Filter and sort media options for a cleaner UI
  const heroMediaOptions = (mediaItems || [])
    .filter(m => m.id && m.fileName && m.fileUrl)
    .filter(m => m.category === 'site_assets' || m.category === 'hero_media')
    .sort((a, b) => a.fileName.localeCompare(b.fileName));

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
          <Unlock className="w-3 h-3" />
          <span>Authenticated Admin Session Active</span>
        </div>

        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Back to Dashboard
            </Link>
            <h1 className="font-headline text-3xl md:text-5xl uppercase tracking-tighter">Edit Studio Story</h1>
            <p className="text-muted-foreground text-sm mt-2">Control the narrative of Yaso's architectural journey.</p>
          </div>
          <Button onClick={handleSaveAbout} className="bg-primary text-white font-headline text-xs uppercase tracking-widest h-12 px-8">
            <Save className="w-4 h-4 mr-2" /> Commit Changes
          </Button>
        </header>

        <section className="space-y-6 reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] text-primary">Landing Hero</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Section Title</label>
                <Input 
                  value={form.title} 
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  className="bg-transparent border-white/10 h-12 font-headline uppercase"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <ImageIcon className="w-3 h-3" /> Select From Media Manager
                  </label>
                  <Select value={form.mediaId} onValueChange={(v) => setForm({...form, mediaId: v, imageUrl: ""})}>
                    <SelectTrigger className="bg-transparent border-white/10 h-12">
                      <SelectValue placeholder="Select Visual..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None / Use Manual URL</SelectItem>
                      {heroMediaOptions.map(m => (
                        <SelectItem key={m.id} value={m.id}>{m.fileName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Upload className="w-3 h-3" /> Manual URL / Local Upload
                  </label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Image URL"
                      value={form.imageUrl} 
                      onChange={(e) => setForm({...form, imageUrl: e.target.value, mediaId: ""})}
                      className="bg-transparent border-white/10 h-12"
                    />
                    <div className="relative shrink-0">
                      <Button variant="outline" className="h-12 border-white/10 aspect-square p-0">
                        <Upload className="w-4 h-4" />
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => handleFileUpload(e, 'hero')} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Story Narrative</label>
                <Textarea 
                  value={form.content} 
                  onChange={(e) => setForm({...form, content: e.target.value})}
                  className="bg-transparent border-white/10 min-h-[250px] leading-relaxed"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">The Mission (Quote)</label>
                <Input 
                  value={form.missionStatement} 
                  onChange={(e) => setForm({...form, missionStatement: e.target.value})}
                  className="bg-transparent border-white/10 italic"
                />
              </div>
            </CardContent>
          </Card>

          <div className="pt-12 border-t border-white/5">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="font-headline text-2xl uppercase tracking-tight">The Collective</h2>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Manage team profiles.</p>
              </div>
              <Button onClick={handleAddMember} variant="outline" className="border-white/10 uppercase text-[10px] tracking-widest h-10 px-6">
                <Plus className="w-4 h-4 mr-2" /> Add Member
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {sortedMembers.map((member) => (
                <Card key={member.id} className="bg-card border-white/10 overflow-hidden reveal-on-scroll">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="w-full md:w-48 aspect-[3/4] bg-muted relative overflow-hidden group">
                        <img src={member.imageUrl || "https://picsum.photos/seed/member/400/600"} className="object-cover w-full h-full" alt={member.name} />
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
                           <Button variant="secondary" size="sm" className="mb-2 relative">
                              <Upload className="w-3 h-3 mr-2" /> Device Photo
                              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => handleFileUpload(e, 'member', member.id)} />
                           </Button>
                           <Input 
                            placeholder="Or URL"
                            value={member.imageUrl || ""}
                            onChange={(e) => handleUpdateMember(member.id, 'imageUrl', e.target.value)}
                            className="w-full bg-black/80 border-white/20 text-[10px] h-8"
                           />
                        </div>
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Name</label>
                            <Input 
                              value={member.name || ""} 
                              onChange={(e) => handleUpdateMember(member.id, 'name', e.target.value)}
                              className="h-10 bg-transparent border-white/5 font-headline uppercase"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Title / Role</label>
                            <Input 
                              value={member.title || ""} 
                              onChange={(e) => handleUpdateMember(member.id, 'title', e.target.value)}
                              className="h-10 bg-transparent border-white/5 text-primary uppercase text-xs tracking-widest"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Bio</label>
                          <Textarea 
                            value={member.bio || ""} 
                            onChange={(e) => handleUpdateMember(member.id, 'bio', e.target.value)}
                            className="bg-transparent border-white/5 min-h-[100px] text-sm"
                          />
                        </div>
                        <div className="flex justify-end pt-2">
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            className="bg-red-950/20 text-red-500 hover:bg-red-500 hover:text-white uppercase text-[9px] tracking-[0.2em]"
                            onClick={() => handleDeleteMember(member.id)}
                          >
                            <Trash2 className="w-3 h-3 mr-2" /> Remove Member
                          </Button>
                        </div>
                      </div>
                    </div>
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
