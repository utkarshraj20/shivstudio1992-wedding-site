import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { CONTACT_DETAILS, INSTAGRAM_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Shiv Studio 1992 by WhatsApp, phone, or contact form."
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's start planning your wedding coverage"
        description="Prefer WhatsApp for faster replies, or send a message from the form below."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <ContactForm />

        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Studio Details
            </p>
            <div className="mt-8 space-y-4 text-slate-300">
              <p>
                <span className="text-white">Phone:</span>{" "}
                <a
                  href={`tel:${CONTACT_DETAILS.phone}`}
                  className="transition hover:text-accent"
                >
                  {CONTACT_DETAILS.phone}
                </a>
              </p>
              <p>
                <span className="text-white">Email:</span>{" "}
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="transition hover:text-accent"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </p>
              <p>
                <span className="text-white">Location:</span>{" "}
                {CONTACT_DETAILS.location}
              </p>
            </div>
            <a
              href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
                "Hi Shiv Studio 1992, I want to check wedding photography availability."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white"
            >
              Chat on WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="ml-0 mt-4 inline-flex rounded-full border border-white/15 px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-accent hover:text-accent sm:ml-4"
            >
              View Instagram
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10">
            <iframe
              title="Shiv Studio 1992 location"
              src={CONTACT_DETAILS.mapEmbedUrl}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
