export const SITE_NAME = "Shiv Studio 1992";
export const SITE_TAGLINE = "Capturing Moments That Last Forever";
export const INSTAGRAM_URL =
  "https://www.instagram.com/__.shivstudio1992?igsh=MXd3amEycHI0MXV5OA%3D%3D&utm_source=qr";

export const PORTFOLIO_CATEGORIES = [
  "Wedding",
  "Pre-wedding",
  "Engagement",
  "Cinematic"
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioItem = {
  _id: string;
  title: string;
  url: string;
  thumbnail: string;
  category: PortfolioCategory;
  type: "image" | "video";
  createdAt?: string;
};

export const FALLBACK_PORTFOLIO: PortfolioItem[] = [
  {
    _id: "fallback-1",
    title: "Mandap Vows & Phere",
    url: "https://images.unsplash.com/photo-1771929836785-065bb7635053?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1771929836785-065bb7635053?auto=format&fit=crop&w=1200&q=80",
    category: "Wedding",
    type: "image"
  },
  {
    _id: "fallback-2",
    title: "Haldi Glow Portraits",
    url: "https://images.unsplash.com/photo-1771992230412-6f922a5ca1c5?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1771992230412-6f922a5ca1c5?auto=format&fit=crop&w=1200&q=80",
    category: "Pre-wedding",
    type: "image"
  },
  {
    _id: "fallback-3",
    title: "Ring Ceremony Moments",
    url: "https://images.unsplash.com/photo-1771992226177-759e116e72f4?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1771992226177-759e116e72f4?auto=format&fit=crop&w=1200&q=80",
    category: "Engagement",
    type: "image"
  },
  {
    _id: "fallback-4",
    title: "Cinematic Couple Entry",
    url: "https://images.unsplash.com/photo-1744804298162-1408874ccfba?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1744804298162-1408874ccfba?auto=format&fit=crop&w=1200&q=80",
    category: "Cinematic",
    type: "image"
  },
  {
    _id: "fallback-5",
    title: "Classic Bridal Portraits",
    url: "https://images.unsplash.com/photo-1771992230412-6f922a5ca1c5?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1771992230412-6f922a5ca1c5?auto=format&fit=crop&w=1200&q=80",
    category: "Wedding",
    type: "image"
  },
  {
    _id: "fallback-6",
    title: "Mehndi & Marigold Details",
    url: "https://images.unsplash.com/photo-1771992226177-759e116e72f4?auto=format&fit=crop&w=1600&q=80",
    thumbnail:
      "https://images.unsplash.com/photo-1771992226177-759e116e72f4?auto=format&fit=crop&w=1200&q=80",
    category: "Pre-wedding",
    type: "image"
  }
];

export const CONTACT_DETAILS = {
  phone: process.env.NEXT_PUBLIC_STUDIO_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "hello@shivstudio1992.com",
  location:
    process.env.NEXT_PUBLIC_STUDIO_LOCATION || "Jaipur, Rajasthan, India",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  mapEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    `https://www.google.com/maps?q=${encodeURIComponent(
      process.env.NEXT_PUBLIC_STUDIO_LOCATION || "Jaipur, Rajasthan, India"
    )}&output=embed`
};
