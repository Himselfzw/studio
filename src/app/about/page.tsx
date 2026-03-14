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

  // Fetch hero media if ID exists
  const heroMediaRef = useMemoFirebase(() => aboutData?.mediaId ? doc(db, "media", aboutData.mediaId) : null, [db, aboutData?.mediaId]);
  const { data: heroMedia } = useDoc(heroMediaRef);

  if (isPageLoading) {
    return (
      <main className="min-h-screen bg-black text-foreground">
        <Navigation />
        <div className="pt-24 px-8 max-w-7xl mx-auto space-y-8">
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-[300px] w-full" />
        </div>
      </main>
    );
  }

  const defaults = {
    title: "Our Narrative",
    content: "Yaso is a proudly Zimbabwean-owned and based jewellery retailer and design house. Founded in 2018, we specialize in curating exquisite jewellery and accessories that blend global elegance with architectural precision.\n\nWhile we offer a wide range of hand-selected retail pieces, we take immense pride in our exclusive custom collections. These house-designed pieces are hand-sculpted in Zimbabwe, capturing moments of fluid motion in permanent form. At Yaso, we believe in providing jewellery that serves as both a beautiful accessory and an enduring legacy.",
    missionStatement: "To provide a curated selection of timeless jewellery and architectural legacies that celebrate the wearer's unique journey.",
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&h=600&auto=format&fit=crop"
  };

  const content = {
    ...defaults,
    ...aboutData
  };

  // Robust fallback logic to ensure src is never an empty string
  const displayHeroUrl = heroMedia?.fileUrl || content.imageUrl || defaults.imageUrl;

  return (
    <main className="min-h-screen bg-black text-foreground">
      <Navigation />

      <section className="pt-24 pb-8 px-8 border-b border-white/5">
        <div className="max-w-4xl mx-auto reveal-on-scroll">
          <span className="text-primary font-headline text-[10px] uppercase tracking-[0.5em] mb-3 block">The Boutique</span>
          <h1 className="font-headline text-4xl md:text-6xl uppercase tracking-tighter mb-6 leading-tight">
            {content.title}
          </h1>
          <div className="aspect-[21/9] relative overflow-hidden mb-8 border border-white/5 p-3 bg-[#0a0a0a]">
            <div className="relative w-full h-full">
              {displayHeroUrl && (
                <Image 
                  src={displayHeroUrl} 
                  alt="Studio Interior" 
                  fill 
                  className="object-cover opacity-60"
                />
              )}
            </div>
          </div>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap max-w-3xl">
            {content.content}
          </p>
        </div>
      </section>

      <section className="py-12 px-8 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
          <h2 className="font-headline text-[10px] uppercase tracking-[0.5em] text-primary mb-6">The Mission</h2>
          <blockquote className="font-headline text-2xl md:text-4xl italic tracking-tight text-white/80 leading-tight">
            "{content.missionStatement}"
          </blockquote>
        </div>
      </section>

      <section className="py-12 px-8 max-w-7xl mx-auto">
        <div className="mb-8 reveal-on-scroll">
          <h2 className="font-headline text-2xl uppercase tracking-[0.2em]">The Team</h2>
          <p className="font-body text-[10px] text-muted-foreground mt-2 uppercase tracking-widest">The hands behind the curation and craft.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {teamMembers?.map((member) => (
            <div key={member.id} className="reveal-on-scroll group">
              <div className="aspect-[3/4] relative overflow-hidden mb-5 grayscale hover:grayscale-0 transition-all duration-1000 p-2 bg-[#0a0a0a] border border-white/5">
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
              <p className="text-primary font-headline text-[8px] uppercase tracking-[0.3em] mb-3">{member.title}</p>
              <p className="font-body text-[11px] text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
          {(!teamMembers || teamMembers.length === 0) && !isTeamLoading && (
            <p className="text-muted-foreground font-body text-xs italic">No team profiles added yet.</p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}