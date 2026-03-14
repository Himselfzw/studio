
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Trash2, 
  Plus, 
  Save, 
  ArrowLeft, 
  Unlock, 
  Loader2, 
  Calendar as CalendarIcon,
  BookOpen,
  ImageIcon
} from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function JournalAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  const journalRef = useMemoFirebase(() => collection(db, "journal"), [db]);
  const { data: posts } = useCollection(journalRef);

  const [newPost, setNewPost] = useState({
    title: "",
    date: new Date().toISOString().split('T')[0],
    content: "",
    coverImageUrl: ""
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const handleAddPost = () => {
    if (!newPost.title || !newPost.content) {
      toast({ variant: "destructive", title: "Missing Data", description: "A title and content are required." });
      return;
    }

    addDocumentNonBlocking(journalRef, {
      ...newPost,
      createdAt: new Date().toISOString()
    });

    toast({ title: "Post Recorded", description: "The studio record has been published." });
    setNewPost({
      title: "",
      date: new Date().toISOString().split('T')[0],
      content: "",
      coverImageUrl: ""
    });
  };

  const handleDeletePost = (id: string) => {
    if (confirm("Permanently delete this journal entry?")) {
      deleteDocumentNonBlocking(doc(db, "journal", id));
      toast({ title: "Entry Removed" });
    }
  };

  const handleUpdatePost = (id: string, field: string, value: any) => {
    updateDocumentNonBlocking(doc(db, "journal", id), { [field]: value });
  };

  const sortedPosts = posts ? [...posts].sort((a, b) => (b.date || "").localeCompare(a.date || "")) : [];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-5xl mx-auto space-y-12">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
          <Unlock className="w-3 h-3" />
          <span>Authenticated Editorial Session Active</span>
        </div>

        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
            <h1 className="font-headline text-4xl md:text-5xl uppercase tracking-tighter">Studio Journal</h1>
            <p className="text-muted-foreground text-sm mt-2">Document the architectural journey and studio records.</p>
          </div>
        </header>

        <section className="reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3 text-primary mb-2">
                <Plus className="w-5 h-5" />
                <h2 className="font-headline text-sm uppercase tracking-widest">Draft New Entry</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Entry Title</label>
                  <Input 
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    placeholder="e.g., THE ETHICS OF ZIMBABWEAN GOLD"
                    className="bg-transparent border-white/10 h-12 font-headline uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Publication Date</label>
                  <Input 
                    type="date"
                    value={newPost.date}
                    onChange={(e) => setNewPost({...newPost, date: e.target.value})}
                    className="bg-transparent border-white/10 h-12 text-white"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Cover Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-4 w-4 h-4 text-white/20" />
                    <Input 
                      value={newPost.coverImageUrl}
                      onChange={(e) => setNewPost({...newPost, coverImageUrl: e.target.value})}
                      placeholder="PASTE IMAGE URL OR SELECT FROM MEDIA MANAGER"
                      className="bg-transparent border-white/10 h-12 pl-12"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Narrative Content</label>
                  <Textarea 
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    placeholder="Write the studio story here..."
                    className="bg-transparent border-white/10 min-h-[200px] leading-relaxed"
                  />
                </div>
              </div>
              <Button onClick={handleAddPost} className="w-full bg-white text-black hover:bg-primary hover:text-white h-14 rounded-none font-headline text-[10px] uppercase tracking-[0.4em] transition-all">
                Publish to Journal
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-8">
           <div className="flex items-center gap-3 text-muted-foreground reveal-on-scroll">
             <BookOpen className="w-4 h-4" />
             <h3 className="font-headline text-[10px] uppercase tracking-[0.5em]">Published Records</h3>
           </div>
           
           <div className="grid grid-cols-1 gap-6">
             {sortedPosts.map((post) => (
               <Card key={post.id} className="bg-card border-white/10 overflow-hidden group reveal-on-scroll">
                 <CardContent className="p-0 flex flex-col md:flex-row">
                   <div className="w-full md:w-64 aspect-[16/10] md:aspect-square bg-muted relative overflow-hidden">
                     <img 
                      src={post.coverImageUrl || "https://picsum.photos/seed/journal/800/800"} 
                      className="object-cover w-full h-full opacity-60 group-hover:opacity-100 transition-opacity" 
                      alt={post.title}
                     />
                   </div>
                   <div className="flex-1 p-8 space-y-6">
                     <div className="flex justify-between items-start">
                       <div className="space-y-1">
                          <div className="flex items-center gap-2 text-primary text-[10px] uppercase tracking-widest mb-2">
                            <CalendarIcon className="w-3 h-3" />
                            <Input 
                              type="date"
                              value={post.date}
                              onChange={(e) => handleUpdatePost(post.id, 'date', e.target.value)}
                              className="h-6 bg-transparent border-none p-0 text-[10px]"
                            />
                          </div>
                          <Input 
                            value={post.title}
                            onChange={(e) => handleUpdatePost(post.id, 'title', e.target.value)}
                            className="bg-transparent border-white/5 font-headline uppercase text-2xl h-10 p-0"
                          />
                       </div>
                       <Button 
                        variant="destructive" 
                        size="icon" 
                        className="bg-red-950/20 text-red-500 border-none"
                        onClick={() => handleDeletePost(post.id)}
                       >
                         <Trash2 className="w-4 h-4" />
                       </Button>
                     </div>
                     <Textarea 
                       value={post.content}
                       onChange={(e) => handleUpdatePost(post.id, 'content', e.target.value)}
                       className="bg-transparent border-white/5 min-h-[120px] text-sm leading-relaxed"
                     />
                   </div>
                 </CardContent>
               </Card>
             ))}
             {sortedPosts.length === 0 && (
               <div className="py-24 text-center border border-dashed border-white/5">
                 <p className="text-muted-foreground text-xs uppercase tracking-[0.3em]">No studio records published yet.</p>
               </div>
             )}
           </div>
        </section>
      </div>
    </main>
  );
}
