
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useCollection, useMemoFirebase, useUser, useAuth } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, Save, Lock, Unlock, Upload } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AboutAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();
  
  const aboutDocRef = useMemoFirebase(() => doc(db, "aboutPages", "main"), [db]);
  const { data: aboutData } = useDoc(aboutDocRef);
  
  const teamRef = useMemoFirebase(() => collection(db, "aboutPages", "main", "teamMembers"), [db]);
  const { data: teamMembers } = useCollection(teamRef);

  const [form, setForm] = useState({
    title: "",
    content: "",
    missionStatement: "",
    imageUrl: ""
  });

  useEffect(() => {
    if (aboutData) {
      setForm({
        title: aboutData.title || "",
        content: aboutData.content || "",
        missionStatement: aboutData.missionStatement || "",
        imageUrl: aboutData.imageUrl || ""
      });
    }
  }, [aboutData]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'member', memberId?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (type === 'hero') {
          setForm({ ...form, imageUrl: base64String });
        } else if (memberId) {
          handleUpdateMember(memberId, 'imageUrl', base64String);
        }
        toast({ title: "Image Uploaded", description: "The visual has been updated via local selection." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAbout = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to save changes." });
      return;
    }
    setDocumentNonBlocking(aboutDocRef, { ...form }, { merge: true });
    toast({ title: "Changes Committed", description: "Your studio story has been updated." });
  };

  const handleAddMember = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to add team members." });
      return;
    }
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
    if (!user) return;
    if (confirm("Permanently remove this team member?")) {
      deleteDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", id));
      toast({ title: "Member Removed", description: "The profile has been deleted." });
    }
  };

  const handleUpdateMember = (id: string, field: string, value: any) => {
    if (!user) return;
    updateDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", id), { [field]: value });
  };

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  const sortedMembers = teamMembers ? [...teamMembers].sort((a, b) => 
    (a.createdAt || "").localeCompare(b.createdAt || "")
  ) : [];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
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
            <span>Authenticated Admin Session Active</span>
          </div>
        )}

        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 reveal-on-scroll">
          <div>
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
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Hero Image</label>
                <div className="flex gap-4">
                   <div className="flex-1">
                      <Input 
                        placeholder="Image URL"
                        value={form.imageUrl} 
                        onChange={(e) => setForm({...form, imageUrl: e.target.value})}
                        className="bg-transparent border-white/10 mb-2"
                      />
                   </div>
                   <div className="relative">
                      <Button variant="outline" className="h-10 border-white/10">
                        <Upload className="w-4 h-4 mr-2" /> Select From Device
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => handleFileUpload(e, 'hero')} />
                      </Button>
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
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Button variant="secondary" size="sm" className="mb-2 relative">
                              <Upload className="w-3 h-3 mr-2" /> Device Photo
                              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => handleFileUpload(e, 'member', member.id)} />
                           </Button>
                           <Input 
                            placeholder="Or URL"
                            value={member.imageUrl || ""}
                            onChange={(e) => handleUpdateMember(member.id, 'imageUrl', e.target.value)}
                            className="w-3/4 bg-black/80 border-white/20 text-[10px] h-8"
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
