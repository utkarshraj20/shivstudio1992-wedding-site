import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Booking",
  description:
    "Check Shiv Studio 1992 availability for wedding, engagement, and pre-wedding coverage."
};

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Check Availability"
        title="Tell us about your celebration"
        description="Submit your date and event details. Our team will confirm availability and package options."
      />
      <BookingForm />
    </section>
  );
}
