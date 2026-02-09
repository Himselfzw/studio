
"use client";

import { useState } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser, useAuth } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, ImageIcon, Link as LinkIcon, Package, Lock, Unlock } from "lucide-react";
import { setDocumentNonBlocking, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";

const CATEGORIES = ["Rings", "Necklaces", "Earrings", "Bracelets"];

export default function ProductsAdmin() {
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();
  
  const productsRef = useMemoFirebase(() => collection(db, "products"), [db]);
  const { data: products } = useCollection(productsRef);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    category: "Rings",
    description: "",
    imageUrl: "",
    imageId: "product-ring-1"
  });

  const handleAddProduct = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Authentication Required", description: "Please start an admin session to save." });
      return;
    }
    if (!newProduct.name) return;
    addDocumentNonBlocking(productsRef, newProduct);
    toast({ title: "Product Added", description: `${newProduct.name} is now in the catalog.` });
    setNewProduct({
      name: "",
      price: 0,
      category: "Rings",
      description: "",
      imageUrl: "",
      imageId: "product-ring-1"
    });
  };

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-24">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-12">
        
        {!user && (
          <div className="bg-primary/10 border border-primary/20 p-6 flex items-center justify-between">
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
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-green-500 mb-4">
            <Unlock className="w-3 h-3" />
            <span>Authenticated Catalog Management Active</span>
          </div>
        )}

        <header className="flex justify-between items-end">
          <div>
            <h1 className="font-headline text-3xl uppercase">Catalog Manager</h1>
            <p className="text-muted-foreground text-sm">Add, edit, and curate your studio's available pieces.</p>
          </div>
        </header>

        {/* Add New Product */}
        <Card className="bg-card border-white/10">
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Product Name</label>
              <Input 
                value={newProduct.name} 
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                placeholder="The Arch Ring"
                className="bg-transparent border-white/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Price ($)</label>
              <Input 
                type="number"
                value={newProduct.price} 
                onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                className="bg-transparent border-white/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground">Category</label>
              <Select value={newProduct.category} onValueChange={(v) => setNewProduct({...newProduct, category: v})}>
                <SelectTrigger className="bg-transparent border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <LinkIcon className="w-3 h-3" /> Image URL (Direct Link)
              </label>
              <Input 
                value={newProduct.imageUrl} 
                onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value, imageId: ""})}
                placeholder="https://images.unsplash.com/..."
                className="bg-transparent border-white/10"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Or Select From Library
              </label>
              <Select 
                value={newProduct.imageId} 
                onValueChange={(v) => setNewProduct({...newProduct, imageId: v, imageUrl: ""})}
              >
                <SelectTrigger className="bg-transparent border-white/10">
                  <SelectValue placeholder="Choose a studio placeholder" />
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
                className="bg-transparent border-white/10 h-24"
              />
            </div>
            <Button onClick={handleAddProduct} className="md:col-span-4 bg-primary text-white uppercase tracking-widest text-xs h-12">
              <Plus className="w-4 h-4 mr-2" /> Add Piece to Catalog
            </Button>
          </CardContent>
        </Card>

        {/* Existing Products List */}
        <div className="grid grid-cols-1 gap-4">
          {products?.map((product) => (
            <Card key={product.id} className="bg-card border-white/10 overflow-hidden">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="w-full md:w-32 aspect-square bg-muted relative overflow-hidden group">
                  {(product.imageUrl || product.imageId) ? (
                    <img 
                      src={product.imageUrl || PlaceHolderImages.find(i => i.id === product.imageId)?.imageUrl} 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" 
                      alt={product.name}
                    />
                  ) : (
                    <Package className="w-8 h-8 absolute inset-0 m-auto text-white/10" />
                  )}
                </div>
                <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4">
                    <Input 
                      value={product.name} 
                      onChange={(e) => {
                        if (!user) return;
                        setDocumentNonBlocking(doc(db, "products", product.id), { name: e.target.value }, { merge: true });
                      }}
                      className="bg-transparent border-white/5 font-headline uppercase"
                    />
                  </div>
                  <div className="md:col-span-2">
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
                  <div className="md:col-span-3">
                    <Select 
                      value={product.category} 
                      onValueChange={(v) => {
                        if (!user) return;
                        setDocumentNonBlocking(doc(db, "products", product.id), { category: v }, { merge: true });
                      }}
                    >
                      <SelectTrigger className="bg-transparent border-white/5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-3 flex justify-end gap-2">
                    <Button 
                      variant="destructive" 
                      size="icon" 
                      onClick={() => {
                        if (!user) return;
                        if(confirm("Remove this product?")) {
                          deleteDocumentNonBlocking(doc(db, "products", product.id));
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
    </main>
  );
}
