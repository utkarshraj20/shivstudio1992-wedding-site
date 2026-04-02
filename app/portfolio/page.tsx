import type { Metadata } from "next";
import PortfolioGallery from "@/components/PortfolioGallery";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Shiv Studio 1992 wedding photography, pre-wedding shoots, engagement stories, and cinematic films."
};

export default function PortfolioPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Portfolio"
        title="Browse timeless images and cinematic wedding films"
        description="Filter by event style and open any story in a full-screen preview."
      />
      <PortfolioGallery />
    </section>
  );
}
