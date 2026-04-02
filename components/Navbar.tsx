import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/booking", label: "Booking" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/shiv-studio-logo.jpeg"
            alt="Shiv Studio 1992 logo"
            width={52}
            height={52}
            className="h-12 w-12 rounded-full border border-accent/40 object-cover"
            priority
          />
          <span className="font-serif text-xl tracking-[0.08em] text-white sm:text-2xl">
            {SITE_NAME}
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.25em] text-slate-300 transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/booking"
          className="rounded-full border border-accent/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent transition hover:bg-accent hover:text-slate-950"
        >
          Enquire
        </Link>
      </nav>
    </header>
  );
}
