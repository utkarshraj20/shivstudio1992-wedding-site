"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PortfolioItem } from "@/lib/constants";
import PortfolioSkeleton from "@/components/PortfolioSkeleton";

export default function FeaturedPortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch("/api/portfolio?limit=6", {
          cache: "no-store"
        });
        const data = await response.json();
        setItems(data.success ? data.items.slice(0, 6) : []);
      } catch {
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  if (isLoading) {
    return <PortfolioSkeleton count={6} />;
  }

  if (!items.length) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-white/5 px-8 py-16 text-center text-slate-300">
        No featured portfolio uploads yet. Add your latest work from the admin
        page.
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {items.slice(0, 6).map((item) => (
          <Link
            key={item._id}
            href="/portfolio"
            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-glow"
          >
            <div className="relative h-96">
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-accent">
                  {item.category}
                </p>
                <h2 className="mt-3 font-serif text-3xl text-white">
                  {item.title}
                </h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
