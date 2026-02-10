"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useDoc, useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { doc, collection, query, orderBy } from "firebase/firestore";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

export default function AboutPage() {
  useScrollReveal();
  const db = useFirestore();

  const aboutDocRef = useMemoFirebase(() => doc(db, "aboutPages", "main"), [db]);
  const { data: aboutData, isLoading: isPageLoading } = useDoc(aboutDocRef);

  const teamRef = useMemoFirebase(() => query(collection(db, "aboutPages", "main", "teamMembers"), orderBy("createdAt", "asc")), [db]);
  const { data: teamMembers, isLoading: isTeamLoading } = useCollection(teamRef);

  if (isPageLoading) {
    return (
      <main className="min-h-screen bg-black text-foreground">
        <Navigation />
        <div className="pt-32 px-8 max-w-7xl mx-auto space-y-8">
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-[300px] w-full" />
        </div>
      </main>
    );
  }

  const content = aboutData || {
    title: "Our Story",
    content: "Yaso is a proudly Zimbabwean-owned and based boutique born from a desire to merge the discipline of architecture with the delicate art of fine jewellery. Founded in 2018, our studio focuses on creating sculptural pieces that celebrate form, light, and the enduring strength of precious metals.\n\nEvery piece is a dialogue between the artisan and the material, hand-sculpted in Zimbabwe to capture a moment of fluid motion in permanent form, inspired by our rich cultural heritage and the majestic landscapes of our home.",
    missionStatement: "To craft architectural legacies that transcend seasons and celebrate the wearer's unique narrative.",
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&h=600&auto=format&fit=crop"
  };

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-32 pb-16 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-4 block">The Studio</span>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-8 leading-tight">
            {content.title}
          </h1>
          <div className="aspect-[21/9] relative overflow-hidden mb-12 border border-white/5 p-4 bg-[#0a0a0a]">
            <div className="relative w-full h-full">
              <Image 
                src={content.imageUrl || "https://picsum.photos/seed/about/1200/600"} 
                alt="Studio Interior" 
                fill 
                className="object-cover opacity-60"
              />
            </div>
          </div>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap max-w-3xl">
            {content.content}
          </p>
        </div>
      </section>

      <section className="py-20 px-8 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <h2 className="font-headline text-[10px] uppercase tracking-[0.5em] text-primary mb-8">The Mission</h2>
          <blockquote className="font-headline text-2xl md:text-4xl italic tracking-tight text-white/80 leading-tight">
            "{content.missionStatement}"
          </blockquote>
        </div>
      </section>

      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="mb-12 reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-[0.2em]">The Collective</h2>
          <p className="font-body text-[10px] text-muted-foreground mt-2 uppercase tracking-widest">Hand-sculpting the future of form.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {teamMembers?.map((member) => (
            <div key={member.id} className="reveal-on-scroll group">
              <div className="aspect-[3/4] relative overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-1000 p-2 bg-[#0a0a0a] border border-white/5">
                <div className="relative w-full h-full overflow-hidden">
                  <Image 
                    src={member.imageUrl || "https://picsum.photos/seed/member/400/600"} 
                    alt={member.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
              </div>
              <h3 className="font-headline text-sm uppercase tracking-widest">{member.name}</h3>
              <p className="text-primary font-headline text-[8px] uppercase tracking-[0.3em] mb-4">{member.title}</p>
              <p className="font-body text-[11px] text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
          {(!teamMembers || teamMembers.length === 0) && !isTeamLoading && (
            <p className="text-muted-foreground font-body text-xs italic">No team members added yet.</p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
