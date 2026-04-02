import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shivstudio1992.com"),
  title: {
    default: `${SITE_NAME} | Wedding Photography & Films`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_TAGLINE,
  keywords: [
    "wedding photographer",
    "pre-wedding shoot",
    "engagement photography",
    "cinematic wedding films",
    "Shiv Studio 1992"
  ],
  openGraph: {
    title: `${SITE_NAME} | Wedding Photography & Films`,
    description: SITE_TAGLINE,
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
