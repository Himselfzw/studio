
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { doc, setDoc, collection, addDoc, deleteDoc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, Save } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export default function AboutAdmin() {
  const db = useFirestore();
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

  const handleSaveAbout = () => {
    setDocumentNonBlocking(aboutDocRef, { ...form, id: "main" }, { merge: true });
  };

  const handleAddMember = () => {
    const name = prompt("Enter member name:");
    if (!name) return;
    addDocumentNonBlocking(teamRef, {
      name,
      title: "Designer",
      bio: "Short biography goes here...",
      imageUrl: "https://picsum.photos/seed/member/400/600",
      aboutPageId: "main"
    });
  };

  const handleDeleteMember = (id: string) => {
    if (confirm("Delete this team member?")) {
      deleteDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", id));
    }
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8">
      <Navigation />
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="font-headline text-3xl uppercase">Admin: About Page</h1>
            <p className="text-muted-foreground text-sm">Control all text and media for your studio story.</p>
          </div>
          <Button onClick={handleSaveAbout} className="bg-primary text-white">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </header>

        <section className="space-y-6">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest">Main Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Title</label>
                <Input 
                  value={form.title} 
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Main Image URL</label>
                <Input 
                  value={form.imageUrl} 
                  onChange={(e) => setForm({...form, imageUrl: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Our Story</label>
                <Textarea 
                  value={form.content} 
                  onChange={(e) => setForm({...form, content: e.target.value})}
                  className="bg-transparent border-white/10 min-h-[200px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Mission Statement</label>
                <Input 
                  value={form.missionStatement} 
                  onChange={(e) => setForm({...form, missionStatement: e.target.value})}
                  className="bg-transparent border-white/10"
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between items-center">
            <h2 className="font-headline text-xl uppercase">Team Members</h2>
            <Button onClick={handleAddMember} variant="outline" className="border-white/10">
              <Plus className="w-4 h-4 mr-2" /> Add Member
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teamMembers?.map((member) => (
              <Card key={member.id} className="bg-card border-white/10">
                <CardContent className="p-4 flex gap-4">
                  <div className="relative w-20 h-24 bg-muted">
                    <img src={member.imageUrl} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Input 
                      value={member.name} 
                      onChange={(e) => setDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", member.id), { name: e.target.value }, { merge: true })}
                      className="h-8 text-sm bg-transparent border-white/5"
                    />
                    <Input 
                      value={member.title} 
                      onChange={(e) => setDocumentNonBlocking(doc(db, "aboutPages", "main", "teamMembers", member.id), { title: e.target.value }, { merge: true })}
                      className="h-8 text-xs bg-transparent border-white/5"
                    />
                    <Button 
                      variant="destructive" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleDeleteMember(member.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
