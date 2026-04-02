import type { Metadata } from "next";
import AdminPortfolioUploader from "@/components/AdminPortfolioUploader";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Admin Portfolio"
};

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Admin Upload"
        title="Add real wedding images and cinematic films to your portfolio"
        description="Upload work by category, preview recent entries, and keep the public gallery updated from one place."
      />
      <AdminPortfolioUploader />
    </section>
  );
}
