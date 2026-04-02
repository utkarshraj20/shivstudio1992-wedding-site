import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story, style, and experience behind Shiv Studio 1992 wedding photography."
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Our Story"
        title="Rooted in emotion, crafted with a cinematic eye"
        description="Shiv Studio 1992 blends documentary honesty with premium visual direction for wedding memories that feel both intimate and iconic."
      />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr]">
        <div className="glass-card overflow-hidden rounded-[2rem] shadow-glow">
          <Image
            src="https://images.unsplash.com/photo-1744804298162-1408874ccfba?auto=format&fit=crop&w=1400&q=80"
            alt="Indian bride and groom in a traditional wedding ceremony"
            width={1200}
            height={1500}
            className="h-full min-h-[560px] w-full object-cover"
            priority
          />
        </div>

        <div className="glass-card rounded-[2rem] p-10 shadow-glow">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">
            Since 1992
          </p>
          <h2 className="mt-6 font-serif text-4xl text-white">
            A legacy studio built around trust, timing, and visual detail.
          </h2>
          <div className="mt-8 space-y-6 text-base leading-8 text-slate-300">
            <p>
              From quiet bridal moments to high-energy baraat celebrations, our
              team works with a calm, observant approach so every important
              expression, ritual, and family connection is preserved beautifully.
            </p>
            <p>
              Our style combines true-to-life color, elegant portrait direction,
              cinematic movement, and refined editing. The result is a final
              gallery and film suite that feels luxurious while staying deeply
              personal to your story.
            </p>
            <p>
              We support end-to-end wedding coverage including multi-day events,
              destination shoots, drone footage, reels, teaser films, and
              premium album design.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["30+", "Years Legacy"],
              ["25+", "Team Specialists"],
              ["4K", "Cinematic Delivery"]
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center"
              >
                <p className="font-serif text-4xl text-accent">{value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
