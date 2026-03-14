
"use client";

import { useMemo, useState, useEffect } from "react";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from "recharts";
import { 
  Globe, 
  Activity, 
  Users, 
  ShoppingBag, 
  ArrowLeft, 
  Loader2, 
  Unlock,
  MapPin,
  Star,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AnalyticsPage() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const selectionsRef = useMemoFirebase(() => query(collection(db, "selections"), orderBy("createdAt", "desc"), limit(200)), [db]);
  const { data: selections, isLoading } = useCollection(selectionsRef);

  const stats = useMemo(() => {
    if (!selections) return { origins: [], productStats: [], totalValue: 0, totalItems: 0, uniqueLocations: 0, topProduct: "None" };

    const locationCounts: Record<string, number> = {};
    const productCounts: Record<string, number> = {};
    let totalValue = 0;
    let totalItems = 0;

    selections.forEach(sel => {
      // Location resolution logic
      let location = 'Unknown Origin';
      
      const city = sel.clientCity && sel.clientCity !== 'Unknown' && sel.clientCity !== 'Unknown City' ? sel.clientCity : null;
      const country = sel.clientCountry && sel.clientCountry !== 'Unknown' && sel.clientCountry !== 'Unknown Country' ? sel.clientCountry : null;

      if (city && country) {
        location = `${city}, ${country}`;
      } else if (country) {
        location = country;
      } else if (city) {
        location = city;
      }
        
      locationCounts[location] = (locationCounts[location] || 0) + 1;
      totalValue += sel.totalPrice || 0;
      
      // Product enquiry counting
      if (sel.items && Array.isArray(sel.items)) {
        sel.items.forEach((item: any) => {
          const name = item.name || "Unnamed Piece";
          productCounts[name] = (productCounts[name] || 0) + (item.quantity || 1);
          totalItems += (item.quantity || 1);
        });
      }
    });

    const origins = Object.entries(locationCounts)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const productStats = Object.entries(productCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const topProduct = productStats.length > 0 ? productStats[0].name : "None indexed";

    return {
      origins,
      productStats,
      totalValue,
      totalItems,
      uniqueLocations: Object.keys(locationCounts).length,
      topProduct
    };
  }, [selections]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const GOLD_COLORS = ['#D4AF37', '#B8860B', '#DAA520', '#C5A059', '#AA8F4D'];
  const BLUE_COLORS = ['#0891b2', '#0e7490', '#155e75', '#164e63', '#064e3b'];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-7xl mx-auto space-y-12">
        
        <header className="space-y-4 reveal-on-scroll">
          <Link href="/admin" className="text-primary text-[10px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="w-3 h-3" /> Back to Dashboard
          </Link>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-cyan-500 mb-2">
            <Unlock className="w-3 h-3" />
            <span>Secure Studio Insights Active</span>
          </div>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter leading-none">Inquiry Analytics</h1>
          <p className="text-muted-foreground text-sm max-w-2xl">A visualization of global interest and architectural engagement with the Yaso Boutique.</p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 reveal-on-scroll">
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-cyan-500 mb-2">
                <Activity className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Total Inquiries</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">{selections?.length || 0}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-emerald-500 mb-2">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Total Value Staged</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">${stats.totalValue.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-amber-500 mb-2">
                <Users className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Unique Origins</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">{stats.uniqueLocations}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-primary mb-2">
                <Star className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Most Enquired</span>
              </div>
              <p className="text-xl font-headline tracking-tighter truncate">{stats.topProduct}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-white/40 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Pieces Selected</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">{stats.totalItems}</p>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Geographic Origins Chart */}
          <Card className="bg-card border-white/10 reveal-on-scroll">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] text-primary flex items-center gap-2">
                <Globe className="w-3 h-3" /> Top Geographic Origins
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[400px] pt-4">
              {isLoading || !isClient ? (
                <div className="h-full flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-white/20" />
                </div>
              ) : stats.origins.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.origins} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#ffffff05" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 10 }} />
                    <YAxis 
                      dataKey="location" 
                      type="category"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#D4AF37', fontSize: 9, textAnchor: 'end' }}
                      width={140}
                    />
                    <Tooltip 
                      cursor={{ fill: '#ffffff05' }}
                      contentStyle={{ backgroundColor: '#050505', border: '1px solid #ffffff10', fontSize: '11px' }}
                      itemStyle={{ color: '#D4AF37' }}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {stats.origins.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={GOLD_COLORS[index % GOLD_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed border-white/5 bg-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Insufficient data for visualization.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Product Popularity Chart */}
          <Card className="bg-card border-white/10 reveal-on-scroll">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] text-cyan-500 flex items-center gap-2">
                <Star className="w-3 h-3" /> Piece Demand
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[400px] pt-4">
              {isLoading || !isClient ? (
                <div className="h-full flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-white/20" />
                </div>
              ) : stats.productStats.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.productStats} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#ffffff05" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 10 }} />
                    <YAxis 
                      dataKey="name" 
                      type="category"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#0891b2', fontSize: 9, textAnchor: 'end' }}
                      width={140}
                    />
                    <Tooltip 
                      cursor={{ fill: '#ffffff05' }}
                      contentStyle={{ backgroundColor: '#050505', border: '1px solid #ffffff10', fontSize: '11px' }}
                      itemStyle={{ color: '#0891b2' }}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {stats.productStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={BLUE_COLORS[index % BLUE_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed border-white/5 bg-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Insufficient selection data for pieces.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 reveal-on-scroll">
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
              <MapPin className="w-3 h-3" /> Recent Inquiry Hubs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {stats.origins.slice(0, 6).map((item, idx) => (
                <div key={idx} className="p-4 bg-white/5 border border-white/5 flex justify-between items-center group hover:bg-white/10 transition-colors">
                  <div className="flex-1 mr-4">
                    <h4 className="font-headline text-xs uppercase tracking-widest text-white/80 truncate">{item.location}</h4>
                  </div>
                  <div className="text-right">
                    <span className="font-headline text-sm text-primary">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> Piece Demand
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {stats.productStats.slice(0, 6).map((item, idx) => (
                <div key={idx} className="p-4 bg-white/5 border border-white/5 flex justify-between items-center group hover:bg-white/10 transition-colors">
                  <div className="flex-1 mr-4">
                    <h4 className="font-headline text-xs uppercase tracking-widest text-white/80 truncate">{item.name}</h4>
                  </div>
                  <div className="text-right">
                    <span className="font-headline text-sm text-cyan-500">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
