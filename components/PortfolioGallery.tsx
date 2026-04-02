"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { PORTFOLIO_CATEGORIES, type PortfolioItem } from "@/lib/constants";
import PortfolioModal from "@/components/PortfolioModal";
import PortfolioSkeleton from "@/components/PortfolioSkeleton";

const filters = ["All", ...PORTFOLIO_CATEGORIES] as const;

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setIsLoading(true);
        setError("");
        const query =
          activeFilter === "All"
            ? "/api/portfolio"
            : `/api/portfolio?category=${encodeURIComponent(activeFilter)}`;

        const response = await fetch(query, { cache: "no-store" });
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load portfolio");
        }

        setItems(data.items);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load portfolio."
        );
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPortfolio();
  }, [activeFilter]);

  const galleryItems = useMemo(() => items, [items]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] transition ${
              activeFilter === filter
                ? "border-accent bg-accent text-slate-950"
                : "border-white/10 text-slate-300 hover:border-accent hover:text-accent"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {error ? (
        <p className="mb-6 rounded-3xl border border-amber-400/20 bg-amber-400/10 px-6 py-4 text-sm text-amber-100">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <PortfolioSkeleton count={6} />
      ) : galleryItems.length ? (
        <div className="grid gap-6 md:grid-cols-3">
          {galleryItems.map((item) => (
            <button
              key={item._id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 text-left shadow-glow"
            >
              <div className="relative h-96 overflow-hidden bg-slate-900">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
                {item.type === "video" ? (
                  <span className="absolute right-5 top-5 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-md">
                    Play Film
                  </span>
                ) : null}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">
                    {item.category}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-white">
                    {item.title}
                  </h2>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-white/10 bg-white/5 px-8 py-16 text-center text-slate-300">
          No portfolio uploads found in this category yet.
        </div>
      )}

      <PortfolioModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
