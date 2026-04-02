import Image from "next/image";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1771929836785-065bb7635053?auto=format&fit=crop&w=1800&q=80"
        alt="Indian bride and groom during wedding pheras"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/10" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 pb-16 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">
            Indian wedding photography and cinematic films
          </p>
          <h1 className="mt-6 font-serif text-6xl text-white md:text-8xl">
            {SITE_NAME}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
            {SITE_TAGLINE}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/portfolio"
              className="rounded-full bg-accent px-10 py-4 text-center text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white"
            >
              View Portfolio
            </Link>
            <Link
              href="/booking"
              className="rounded-full border border-white/20 px-10 py-4 text-center text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-accent hover:text-accent"
            >
              Check Availability
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
