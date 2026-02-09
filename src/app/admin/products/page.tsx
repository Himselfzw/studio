
"use client";

import { useState, useMemo } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser, useAuth } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, ImageIcon, Link as LinkIcon, Package, Lock, Unlock, Upload, Loader2 } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";

export default function ProductsAdmin() {
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();
  
  const productsRef = useMemoFirebase(() => collection(db, "products"), [db]);
  const { data: products } = useCollection(productsRef);

  // Derive unique existing categories for the dropdown, merging defaults with actual usage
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isNew: boolean, id?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessingImage(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (isNew) {
          setNewProduct({ ...newProduct, imageUrl: base64String, imageId: "" });
        } else if (id) {
          setDocumentNonBlocking(doc(db, "products", id), { imageUrl: base64String, imageId: "" }, { merge: true });
        }
        setIsProcessingImage(false);
        toast({ title: "Image Prepared", description: "The visual has been processed and committed to the studio database." });
      };
      reader.onerror = () => {
        setIsProcessingImage(false);
        toast({ variant: "destructive", title: "Upload Failed", description: "There was an error processing the image file." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to save changes." });
      return;
    }
    
    const categoryToSave = customCategory.trim() || newProduct.category;
    
    if (!newProduct.name || !categoryToSave) {
      toast({ variant: "destructive", title: "Missing Data", description: "A product name and category are required for the catalog." });
      return;
    }

    addDocumentNonBlocking(productsRef, { 
      ...newProduct, 
      category: categoryToSave,
      createdAt: new Date().toISOString()
    });
    
    toast({ title: "Product Added", description: `${newProduct.name} has been successfully added to the ${categoryToSave} series.` });
    
    setNewProduct({
      name: "",
      price: 0,
      category: categoryToSave, // Keep the last used category for convenience
      description: "",
      imageUrl: "",
      imageId: "product-ring-1"
    });
    setCustomCategory("");
  };

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-12">
        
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
            <span>Authenticated Catalog Management Active</span>
          </div>
        )}

        <header className="flex justify-between items-end reveal-on-scroll">
          <div>
            <h1 className="font-headline text-3xl uppercase tracking-tight">Catalog Manager</h1>
            <p className="text-muted-foreground text-sm mt-1">Add, edit, and curate your studio's available pieces.</p>
          </div>
        </header>

        <Card className="bg-card border-white/10 reveal-on-scroll">
          <CardContent className="p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Product Name</label>
              <Input 
                value={newProduct.name} 
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                placeholder="e.g., The Arch Ring"
                className="bg-transparent border-white/10 h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Price ($)</label>
              <Input 
                type="number"
                value={newProduct.price} 
                onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                className="bg-transparent border-white/10 h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Category Selection</label>
              <Select value={newProduct.category} onValueChange={(v) => setNewProduct({...newProduct, category: v})}>
                <SelectTrigger className="bg-transparent border-white/10 h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {existingCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-primary font-bold">Create New Category</label>
              <Input 
                value={customCategory} 
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="e.g., Anniversary, Limited Edition"
                className="bg-primary/5 border-primary/20 h-12"
              />
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider italic">Adding a product with this name will save it to your selection list.</p>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Upload className="w-3 h-3" /> Photo Upload
              </label>
              <div className="relative">
                <Input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, true)}
                  disabled={isProcessingImage}
                  className="bg-transparent border-white/10 cursor-pointer pt-2 h-12"
                />
                {isProcessingImage && (
                  <div className="absolute right-3 top-3">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <LinkIcon className="w-3 h-3" /> Image URL
              </label>
              <Input 
                value={newProduct.imageUrl} 
                onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value, imageId: ""})}
                placeholder="https://images.unsplash.com/..."
                className="bg-transparent border-white/10 h-12"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Studio Library
              </label>
              <Select 
                value={newProduct.imageId} 
                onValueChange={(v) => setNewProduct({...newProduct, imageId: v, imageUrl: ""})}
              >
                <SelectTrigger className="bg-transparent border-white/10 h-12">
                  <SelectValue placeholder="Choose a placeholder" />
                </SelectTrigger>
                <SelectContent>
                  {PlaceHolderImages.filter(img => img.id.startsWith('product-')).map(img => (
                    <SelectItem key={img.id} value={img.id}>{img.description}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Description</label>
              <Textarea 
                value={newProduct.description}
                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                placeholder="Describe the architectural details and materials..."
                className="bg-transparent border-white/10 min-h-[120px]"
              />
            </div>
            <Button onClick={handleAddProduct} className="md:col-span-4 bg-primary text-white uppercase tracking-[0.3em] text-[10px] h-14 hover:scale-[1.01] transition-transform">
              <Plus className="w-4 h-4 mr-2" /> Add Piece to Catalog
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
           <h2 className="font-headline text-xs uppercase tracking-[0.5em] text-muted-foreground mb-8">Current Collection</h2>
           <div className="grid grid-cols-1 gap-4">
            {products?.sort((a,b) => (b.createdAt || "").localeCompare(a.createdAt || "")).map((product) => (
              <Card key={product.id} className="bg-card border-white/10 overflow-hidden reveal-on-scroll">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  <div className="w-full md:w-48 aspect-square bg-muted relative overflow-hidden group">
                    {(product.imageUrl || product.imageId) ? (
                      <img 
                        src={product.imageUrl || PlaceHolderImages.find(i => i.id === product.imageId)?.imageUrl} 
                        className="object-cover w-full h-full" 
                        alt={product.name}
                      />
                    ) : (
                      <Package className="w-8 h-8 absolute inset-0 m-auto text-white/10" />
                    )}
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
                      <label className="cursor-pointer bg-white text-black p-2 rounded-full mb-2 hover:bg-primary hover:text-white transition-colors">
                        <Upload className="w-4 h-4" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, false, product.id)} />
                      </label>
                      <span className="text-[8px] uppercase tracking-widest text-white">Update Photo</span>
                    </div>
                  </div>
                  <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-4 space-y-2">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Product Name</label>
                      <Input 
                        value={product.name} 
                        onChange={(e) => {
                          if (!user) return;
                          setDocumentNonBlocking(doc(db, "products", product.id), { name: e.target.value }, { merge: true });
                        }}
                        className="bg-transparent border-white/5 font-headline uppercase"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Price ($)</label>
                      <Input 
                        type="number"
                        value={product.price} 
                        onChange={(e) => {
                          if (!user) return;
                          setDocumentNonBlocking(doc(db, "products", product.id), { price: Number(e.target.value) }, { merge: true });
                        }}
                        className="bg-transparent border-white/5"
                      />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <label className="text-[8px] uppercase tracking-widest text-muted-foreground">Category</label>
                      <Input 
                        value={product.category} 
                        onChange={(e) => {
                          if (!user) return;
                          setDocumentNonBlocking(doc(db, "products", product.id), { category: e.target.value }, { merge: true });
                        }}
                        className="bg-transparent border-white/5 uppercase text-[10px] tracking-widest text-primary font-bold"
                      />
                    </div>
                    <div className="md:col-span-3 flex justify-end gap-2">
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="bg-red-950/20 text-red-500 hover:bg-red-500 hover:text-white border-none"
                        onClick={() => {
                          if (!user) return;
                          if(confirm(`Permanently remove ${product.name} from the catalog?`)) {
                            deleteDocumentNonBlocking(doc(db, "products", product.id));
                            toast({ title: "Product Removed", description: "The piece has been deleted from your database." });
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
