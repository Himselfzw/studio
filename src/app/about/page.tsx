
"use client";

import { Navigation } from "@/components/navigation";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useDoc, useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

export default function AboutPage() {
  useScrollReveal();
  const db = useFirestore();

  // Fetch the main about page content
  const aboutDocRef = useMemoFirebase(() => doc(db, "aboutPages", "main"), [db]);
  const { data: aboutData, isLoading: isPageLoading } = useDoc(aboutDocRef);

  // Fetch team members
  const teamRef = useMemoFirebase(() => collection(db, "aboutPages", "main", "teamMembers"), [db]);
  const { data: teamMembers, isLoading: isTeamLoading } = useCollection(teamRef);

  if (isPageLoading) {
    return (
      <main className="min-h-screen bg-black text-foreground">
        <Navigation />
        <div className="pt-40 px-8 max-w-7xl mx-auto space-y-12">
          <Skeleton className="h-20 w-3/4" />
          <Skeleton className="h-[400px] w-full" />
        </div>
      </main>
    );
  }

  // Fallback if no data exists yet
  const content = aboutData || {
    title: "Our Story",
    content: "Yaso was born from a desire to merge the discipline of architecture with the delicate art of fine jewellery. Founded in 2018, our London-based studio focuses on creating sculptural pieces that celebrate form, light, and the enduring strength of precious metals.\n\nEvery piece is a dialogue between the artisan and the material, hand-sculpted to capture a moment of fluid motion in permanent form.",
    missionStatement: "To craft architectural legacies that transcend seasons and celebrate the wearer's unique narrative.",
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&h=600&auto=format&fit=crop"
  };

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-xs uppercase tracking-[0.4em] mb-6 block">The Studio</span>
          <h1 className="font-headline text-5xl md:text-7xl uppercase tracking-tighter mb-8 leading-tight">
            {content.title}
          </h1>
          <div className="aspect-[21/9] relative overflow-hidden mb-12 border border-white/5">
            <Image 
              src={content.imageUrl || "https://picsum.photos/seed/about/1200/600"} 
              alt="Studio Interior" 
              fill 
              className="object-cover opacity-60"
            />
          </div>
          <p className="font-body text-xl md:text-2xl text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {content.content}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-8 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <h2 className="font-headline text-xs uppercase tracking-[0.5em] text-primary mb-12">The Mission</h2>
          <blockquote className="font-headline text-3xl md:text-5xl italic tracking-tight text-white/90">
            "{content.missionStatement}"
          </blockquote>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="mb-16 reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-widest">The Collective</h2>
          <p className="font-body text-xs text-muted-foreground mt-2">The hands and minds behind the craft.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {teamMembers?.map((member) => (
            <div key={member.id} className="reveal-on-scroll group">
              <div className="aspect-[3/4] relative overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-700">
                <Image 
                  src={member.imageUrl} 
                  alt={member.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-headline text-lg uppercase tracking-tight">{member.name}</h3>
              <p className="text-primary font-headline text-[10px] uppercase tracking-widest mb-4">{member.title}</p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
          {(!teamMembers || teamMembers.length === 0) && !isTeamLoading && (
            <p className="text-muted-foreground font-body text-sm italic">No team members added yet.</p>
          )}
        </div>
      </section>

      <footer className="py-24 px-8 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-headline text-2xl uppercase tracking-tighter mb-8">Yaso</h3>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2024 Yaso Jewellery Designs & Accessories.
          </p>
        </div>
      </footer>
    </main>
  );
}
