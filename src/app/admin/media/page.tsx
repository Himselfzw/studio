"use client";

import { useState, useMemo, useEffect } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Trash2, 
  Upload, 
  Loader2, 
  ArrowLeft, 
  Search, 
  Filter, 
  FileImage, 
  FileVideo, 
  ExternalLink,
  Plus,
  Unlock,
  Eye
} from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  { value: "hero_media", label: "Hero Media" },
  { value: "materials", label: "Materials" },
  { value: "journal", label: "Journal" },
  { value: "collections", label: "Collections" },
  { value: "site_assets", label: "Site Assets" }
];

export default function MediaManager() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  const mediaRef = useMemoFirebase(() => collection(db, "media"), [db]);
  const { data: mediaItems, isLoading: isMediaLoading } = useCollection(mediaRef);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const filteredMedia = useMemo(() => {
    if (!mediaItems) return [];
    return mediaItems.filter(item => {
      const matchesSearch = item.fileName?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || ""));
  }, [mediaItems, searchTerm, categoryFilter]);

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        let finalUrl = reader.result as string;
        const mediaType = file.type.startsWith('video') ? 'video' : 'image';
        
        if (mediaType === 'image') {
          try {
            finalUrl = await compressImage(finalUrl);
          } catch (error) {
            console.error("Compression failed", error);
          }
        }

        addDocumentNonBlocking(mediaRef, {
          fileName: file.name,
          fileUrl: finalUrl,
          mediaType,
          category: "site_assets",
          uploadedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        
        setIsUploading(false);
        toast({ title: "Asset Optimized", description: `${file.name} has been processed for the gallery.` });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteMedia = (id: string, name: string) => {
    if (confirm(`Permanently remove ${name}? This action cannot be undone.`)) {
      deleteDocumentNonBlocking(doc(db, "media", id));
      toast({ title: "Asset Removed" });
    }
  };

  const handleUpdateCategory = (id: string, newCategory: string) => {
    setDocumentNonBlocking(doc(db, "media", id), { 
      category: newCategory,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    toast({ title: "Classification Updated" });
  };

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
          <Unlock className="w-3 h-3" />
          <span>Authenticated Studio Gallery Access</span>
        </div>

        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
            <h1 className="font-headline text-4xl md:text-5xl uppercase tracking-tighter">Media Assets</h1>
            <p className="text-muted-foreground text-sm max-w-lg">Centralized repository for all visual assets across the Yaso Boutique.</p>
          </div>
          <div className="relative group">
            <Button disabled={isUploading} className="bg-primary text-white h-12 px-8 font-headline text-xs uppercase tracking-widest">
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
              Upload New Asset
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                accept="image/*,video/*"
                onChange={handleFileUpload}
              />
            </Button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 reveal-on-scroll">
          <div className="md:col-span-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <Input 
              placeholder="SEARCH BY FILE NAME..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 bg-white/5 border-white/10 rounded-none uppercase text-xs tracking-widest"
            />
          </div>
          <div className="md:col-span-4">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="h-12 bg-white/5 border-white/10 rounded-none uppercase text-xs tracking-widest">
                <div className="flex items-center gap-2">
                  <Filter className="w-3 h-3 text-primary" />
                  <SelectValue placeholder="All Categories" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {CATEGORIES.map(cat => <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMedia.map((item) => (
            <Card key={item.id} className="bg-card border-white/10 group overflow-hidden reveal-on-scroll">
              <div className="aspect-square relative bg-black flex items-center justify-center">
                {item.mediaType === 'video' ? (
                  <div className="w-full h-full relative">
                    <video className="w-full h-full object-cover opacity-60">
                      <source src={item.fileUrl} />
                    </video>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileVideo className="w-10 h-10 text-primary/40" />
                    </div>
                  </div>
                ) : (
                  <img src={item.fileUrl} alt={item.fileName} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
                
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center space-y-4">
                   <p className="text-[10px] uppercase tracking-widest text-white/60 truncate w-full">{item.fileName}</p>
                   <div className="flex gap-2">
                     <Button size="icon" variant="outline" className="border-white/10" asChild>
                       <a href={item.fileUrl} target="_blank" rel="noopener noreferrer">
                        <Eye className="w-4 h-4" />
                       </a>
                     </Button>
                     <Button 
                      size="icon" 
                      variant="destructive" 
                      className="bg-red-950/20 text-red-500 border-none"
                      onClick={() => handleDeleteMedia(item.id, item.fileName)}
                     >
                       <Trash2 className="w-4 h-4" />
                     </Button>
                   </div>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1">
                  <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Classification</label>
                  <Select value={item.category} onValueChange={(v) => handleUpdateCategory(item.id, v)}>
                    <SelectTrigger className="h-8 bg-transparent border-white/5 text-[9px] uppercase tracking-widest">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-between items-end text-[8px] uppercase tracking-widest text-muted-foreground pt-2 border-t border-white/5">
                   <span>{item.mediaType}</span>
                   <span>{new Date(item.uploadedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredMedia.length === 0 && !isMediaLoading && (
            <div className="col-span-full py-24 text-center border border-dashed border-white/5 bg-white/5">
              <p className="text-muted-foreground text-xs uppercase tracking-[0.3em]">No assets found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
