"use client";

import { useState, useMemo, useEffect } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, ImageIcon, Link as LinkIcon, Package, Unlock, Upload, Loader2, ArrowLeft, Eye } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { toast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductsAdmin() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  const productsRef = useMemoFirebase(() => collection(db, "products"), [db]);
  const { data: products } = useCollection(productsRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const existingCategories = useMemo(() => {
    const defaults = ["Rings", "Necklaces", "Earrings", "Bracelets"];
    const fromProducts = products?.map(p => p.category).filter(Boolean) || [];
    return Array.from(new Set([...defaults, ...fromProducts])).sort();
  }, [products]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    category: "Rings",
    description: "",
    imageUrl: "",
    imageId: "product-ring-1"
  });

  const [customCategory, setCustomCategory] = useState("");
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isNew: boolean, id?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessingImage(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const compressedBase64 = await compressImage(reader.result as string);
          if (isNew) {
            setNewProduct({ ...newProduct, imageUrl: compressedBase64, imageId: "" });
          } else if (id) {
            setDocumentNonBlocking(doc(db, "products", id), { imageUrl: compressedBase64, imageId: "" }, { merge: true });
          }
          toast({ title: "Visual Optimized", description: "The image has been scaled for studio standards." });
        } catch (error) {
          toast({ variant: "destructive", title: "Optimization Failed" });
        } finally {
          setIsProcessingImage(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = () => {
    const categoryToSave = customCategory.trim() || newProduct.category;
    
    if (!newProduct.name || !categoryToSave) {
      toast({ variant: "destructive", title: "Missing Data", description: "Name and category are required." });
      return;
    }

    addDocumentNonBlocking(productsRef, { 
      ...newProduct, 
      category: categoryToSave,
      createdAt: new Date().toISOString()
    });
    
    toast({ title: "Product Added", description: `${newProduct.name} has been added to the catalog.` });
    
    setNewProduct({
      name: "",
      price: 0,
      category: categoryToSave,
      description: "",
      imageUrl: "",
      imageId: "product-ring-1"
    });
    setCustomCategory("");
    setShowPreview(false);
  };

  const previewImageUrl = newProduct.imageUrl || PlaceHolderImages.find(i => i.id === newProduct.imageId)?.imageUrl || "";

  return (
    <main className="min-h-screen bg-black text-foreground pt-24 sm:pt-32 px-4 sm:px-8 pb-24">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4 reveal-on-scroll">
          <Unlock className="w-3 h-3" />
          <span>Authenticated Management Active</span>
        </div>

        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 reveal-on-scroll">
          <div className="space-y-2">
            <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft className="w-3 h-3" /> Dashboard
            </Link>
            <h1 className="font-headline text-3xl sm:text-4xl uppercase tracking-tight">Catalogue Manager</h1>
            <p className="text-muted-foreground text-xs sm:text-sm mt-1">Curate your studio's collection.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Card className="lg:col-span-8 bg-card border-white/10 reveal-on-scroll">
            <CardContent className="p-4 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Product Name</label>
                <Input 
                  value={newProduct.name} 
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  placeholder="e.g., The Arch Ring"
                  className="bg-transparent border-white/10 h-12 rounded-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Price ($)</label>
                <Input 
                  type="number"
                  value={newProduct.price} 
                  onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                  className="bg-transparent border-white/10 h-12 rounded-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Category</label>
                <Select value={newProduct.category} onValueChange={(v) => setNewProduct({...newProduct, category: v})}>
                  <SelectTrigger className="bg-transparent border-white/10 h-12 rounded-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {existingCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-primary font-bold">New Category</label>
                <Input 
                  value={customCategory} 
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g., Anniversary Series"
                  className="bg-primary/5 border-primary/20 h-12 rounded-none"
                />
              </div>

              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Upload className="w-3 h-3" /> File
                  </label>
                  <div className="relative">
                    <Input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, true)}
                      className="bg-transparent border-white/10 cursor-pointer pt-2 h-12 rounded-none text-[8px] uppercase"
                    />
                    {isProcessingImage && <Loader2 className="absolute right-2 top-3.5 w-4 h-4 animate-spin text-primary" />}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <LinkIcon className="w-3 h-3" /> URL
                  </label>
                  <Input 
                    value={newProduct.imageUrl} 
                    onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value, imageId: ""})}
                    className="bg-transparent border-white/10 h-12 rounded-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <ImageIcon className="w-3 h-3" /> Library
                  </label>
                  <Select 
                    value={newProduct.imageId} 
                    onValueChange={(v) => setNewProduct({...newProduct, imageId: v, imageUrl: ""})}
                  >
                    <SelectTrigger className="bg-transparent border-white/10 h-12 rounded-none text-xs">
                      <SelectValue placeholder="Library" />
                    </SelectTrigger>
                    <SelectContent>
                      {PlaceHolderImages.filter(img => img.id.startsWith('product-')).map(img => (
                        <SelectItem key={img.id} value={img.id}>{img.description}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Architectural Description</label>
                <Textarea 
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="bg-transparent border-white/10 min-h-[100px] rounded-none"
                />
              </div>

              <div className="md:col-span-2 flex gap-4 pt-4">
                <Button 
                  onClick={() => setShowPreview(!showPreview)} 
                  variant="outline" 
                  className="flex-1 border-white/10 uppercase tracking-widest text-[10px] h-14"
                >
                  <Eye className="w-4 h-4 mr-2" /> {showPreview ? "Hide Preview" : "Live Preview"}
                </Button>
                <Button onClick={handleAddProduct} className="flex-[2] bg-primary text-white uppercase tracking-[0.3em] text-[10px] h-14 rounded-none">
                  <Plus className="w-4 h-4 mr-2" /> Commit to Catalogue
                </Button>
              </div>
            </CardContent>
          </Card>

          <aside className="lg:col-span-4 reveal-on-scroll">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-6">Visual Context</h3>
            {showPreview ? (
              <div className="p-8 bg-zinc-950/50 border border-white/5 border-dashed">
                <ProductCard 
                  id="preview"
                  name={newProduct.name || "UNNAMED PIECE"}
                  price={`$${newProduct.price.toLocaleString()}`}
                  category={customCategory || newProduct.category}
                  imageUrl={previewImageUrl}
                  imageHint="preview"
                />
              </div>
            ) : (
              <div className="aspect-[4/5] bg-zinc-950/30 border border-white/5 flex flex-col items-center justify-center text-center p-12">
                <Package className="w-12 h-12 text-white/5 mb-4" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">Architectural Preview Hidden</p>
              </div>
            )}
          </aside>
        </div>

        <div className="space-y-6">
           <div className="flex justify-between items-baseline reveal-on-scroll">
             <h2 className="font-headline text-[10px] uppercase tracking-[0.5em] text-muted-foreground">Current Collection</h2>
             <span className="text-[10px] text-primary uppercase tracking-widest">{products?.length || 0} Pieces Catalogued</span>
           </div>
           <div className="grid grid-cols-1 gap-4">
            {products?.sort((a,b) => (b.createdAt || "").localeCompare(a.createdAt || "")).map((product) => (
              <Card key={product.id} className="bg-card border-white/10 overflow-hidden reveal-on-scroll group/row">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="w-full md:w-32 lg:w-48 aspect-square bg-muted relative overflow-hidden group">
                    <img 
                      src={product.imageUrl || PlaceHolderImages.find(i => i.id === product.imageId)?.imageUrl || "https://picsum.photos/seed/placeholder/400/400"} 
                      className="object-cover w-full h-full opacity-60 group-hover:opacity-100 transition-opacity" 
                      alt={product.name}
                    />
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
                      <label className="cursor-pointer bg-white text-black p-2 rounded-full mb-2 hover:bg-primary hover:text-white transition-colors">
                        <Upload className="w-4 h-4" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, false, product.id)} />
                      </label>
                      <span className="text-[8px] uppercase tracking-widest text-white">Update Visual</span>
                    </div>
                  </div>
                  <div className="flex-1 p-4 sm:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-8 items-center">
                    <div className="md:col-span-5 space-y-1">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Product Identity</label>
                      <Input 
                        value={product.name} 
                        onChange={(e) => {
                          setDocumentNonBlocking(doc(db, "products", product.id), { name: e.target.value }, { merge: true });
                        }}
                        className="bg-transparent border-white/5 font-headline uppercase h-9 rounded-none text-xs"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-1">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Value</label>
                      <Input 
                        type="number"
                        value={product.price} 
                        onChange={(e) => {
                          setDocumentNonBlocking(doc(db, "products", product.id), { price: Number(e.target.value) }, { merge: true });
                        }}
                        className="bg-transparent border-white/5 h-9 rounded-none text-xs"
                      />
                    </div>
                    <div className="md:col-span-3 space-y-1">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Classification</label>
                      <Input 
                        value={product.category} 
                        onChange={(e) => {
                          setDocumentNonBlocking(doc(db, "products", product.id), { category: e.target.value }, { merge: true });
                        }}
                        className="bg-transparent border-white/5 uppercase text-[10px] tracking-widest text-primary font-bold h-9 rounded-none"
                      />
                    </div>
                    <div className="md:col-span-2 flex justify-end">
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="bg-red-950/20 text-red-500 hover:bg-red-500 hover:text-white border-none w-9 h-9"
                        onClick={() => {
                          if(confirm(`Permanently remove ${product.name}?`)) {
                            deleteDocumentNonBlocking(doc(db, "products", product.id));
                            toast({ title: "Visual Removed" });
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
