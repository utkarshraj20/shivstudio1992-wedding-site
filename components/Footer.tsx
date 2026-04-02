import Image from "next/image";
import Link from "next/link";
import { CONTACT_DETAILS, INSTAGRAM_URL, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/shiv-studio-logo.jpeg"
              alt="Shiv Studio 1992 logo"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full border border-accent/40 object-cover"
            />
            <p className="font-serif text-3xl text-white">{SITE_NAME}</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
            Premium wedding photography and cinematic films crafted for couples
            who want emotion-led storytelling with a polished visual finish.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm uppercase tracking-[0.25em] text-slate-300 sm:text-right">
          <Link href="/portfolio" className="transition hover:text-accent">
            Portfolio
          </Link>
          <Link href="/booking" className="transition hover:text-accent">
            Booking
          </Link>
          <a
            href={`tel:${CONTACT_DETAILS.phone}`}
            className="transition hover:text-accent"
          >
            {CONTACT_DETAILS.phone}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-accent"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
