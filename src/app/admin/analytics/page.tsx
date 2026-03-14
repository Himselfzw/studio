
"use client";

import { useMemo } from "react";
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
  MapPin
} from "lucide-react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AnalyticsPage() {
  useScrollReveal();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  const selectionsRef = useMemoFirebase(() => query(collection(db, "selections"), orderBy("createdAt", "desc"), limit(100)), [db]);
  const { data: selections, isLoading } = useCollection(selectionsRef);

  const stats = useMemo(() => {
    if (!selections) return { origins: [], totalValue: 0, totalItems: 0, uniqueLocations: 0 };

    const locationCounts: Record<string, number> = {};
    let totalValue = 0;
    let totalItems = 0;

    selections.forEach(sel => {
      const location = (sel.clientCity && sel.clientCountry) 
        ? `${sel.clientCity}, ${sel.clientCountry}` 
        : (sel.clientIp || 'Unknown');
        
      locationCounts[location] = (locationCounts[location] || 0) + 1;
      totalValue += sel.totalPrice || 0;
      totalItems += sel.items?.length || 0;
    });

    const origins = Object.entries(locationCounts)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return {
      origins,
      totalValue,
      totalItems,
      uniqueLocations: Object.keys(locationCounts).length
    };
  }, [selections]);

  if (isUserLoading || !user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </main>
    );
  }

  const COLORS = ['#D4AF37', '#B8860B', '#DAA520', '#C5A059', '#AA8F4D'];

  return (
    <main className="min-h-screen bg-black text-foreground pt-32 px-8 pb-32">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-12">
        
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

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 reveal-on-scroll">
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
                <span className="text-[10px] uppercase tracking-widest">Unique Locations</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">{stats.uniqueLocations}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-primary mb-2">
                <Globe className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest">Total Pieces Selected</span>
              </div>
              <p className="text-3xl font-headline tracking-tighter">{stats.totalItems}</p>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Card className="lg:col-span-8 bg-card border-white/10 reveal-on-scroll">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-[0.3em] text-primary">Top Geographic Origins</CardTitle>
            </CardHeader>
            <CardContent className="h-[400px] pt-4">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-white/20" />
                </div>
              ) : stats.origins.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.origins} layout="vertical" margin={{ top: 20, right: 30, left: 100, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#ffffff05" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 10 }} />
                    <YAxis 
                      dataKey="location" 
                      type="category"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#D4AF37', fontSize: 9, textAnchor: 'end' }}
                      width={90}
                    />
                    <Tooltip 
                      cursor={{ fill: '#ffffff05' }}
                      contentStyle={{ backgroundColor: '#050505', border: '1px solid #ffffff10', fontSize: '12px' }}
                      itemStyle={{ color: '#D4AF37' }}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {stats.origins.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed border-white/5 bg-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Insufficient geographic data for visualization.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="lg:col-span-4 space-y-6 reveal-on-scroll">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
              <MapPin className="w-3 h-3" /> Recent Origins
            </h3>
            <div className="space-y-3">
              {stats.origins.map((item, idx) => (
                <div key={idx} className="p-4 bg-white/5 border border-white/5 flex justify-between items-center group hover:bg-white/10 transition-colors">
                  <div className="flex-1 mr-4">
                    <h4 className="font-headline text-xs uppercase tracking-widest text-white/80 truncate">{item.location}</h4>
                    <p className="text-[8px] text-muted-foreground uppercase tracking-widest mt-1">Market Origin</p>
                  </div>
                  <div className="text-right">
                    <span className="font-headline text-sm text-primary">{item.count}</span>
                    <p className="text-[8px] text-muted-foreground uppercase tracking-widest">Inquiries</p>
                  </div>
                </div>
              ))}
              {stats.origins.length === 0 && (
                <p className="text-[10px] text-muted-foreground italic">No geographic identities indexed yet.</p>
              )}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
