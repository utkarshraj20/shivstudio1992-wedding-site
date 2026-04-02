import type { Metadata } from "next";
import Link from "next/link";
import FeaturedPortfolio from "@/components/FeaturedPortfolio";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Home"
};

const highlights = [
  { value: "12+", label: "Years of wedding storytelling" },
  { value: "450+", label: "Celebrations captured across India" },
  { value: "48h", label: "Fast lead response on availability" }
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="glass-card rounded-3xl p-8 text-center shadow-glow"
            >
              <p className="font-serif text-5xl text-accent">{item.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="A curated glimpse into recent weddings, engagements, and films"
          description="Browse our highlighted visual stories, then explore the full archive by category."
        />
        <FeaturedPortfolio />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[2rem] p-10 text-center shadow-glow md:p-16">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">
            Your date deserves a cinematic memory
          </p>
          <h2 className="mt-6 font-serif text-4xl text-white md:text-6xl">
            Let&apos;s craft a wedding story that feels honest, grand, and
            timeless.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Share your event date, venue, and vision. We&apos;ll respond with
            availability, coverage recommendations, and package guidance.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white"
            >
              Check Availability
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/15 px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-accent hover:text-accent"
            >
              Talk To Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
