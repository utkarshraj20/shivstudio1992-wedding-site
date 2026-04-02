"use client";

import Image from "next/image";
import type { PortfolioItem } from "@/lib/constants";

type PortfolioModalProps = {
  item: PortfolioItem | null;
  onClose: () => void;
};

export default function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  if (!item) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[60] bg-slate-950/90 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div
        className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-background"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <p className="font-serif text-2xl text-white">{item.title}</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-slate-300 hover:text-accent"
          >
            Close
          </button>
        </div>

        <div className="relative aspect-[16/10] bg-black">
          {item.type === "image" ? (
            <Image
              src={item.url}
              alt={item.title}
              fill
              sizes="100vw"
              className="object-contain"
            />
          ) : (
            <video
              src={item.url}
              poster={item.thumbnail}
              controls
              autoPlay
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
