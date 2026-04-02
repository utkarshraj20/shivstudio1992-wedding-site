import { CONTACT_DETAILS } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
        "Hi Shiv Studio 1992, I want to enquire about wedding photography."
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/40 transition hover:scale-105"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-current"
      >
        <path d="M16.02 3C8.84 3 3 8.74 3 15.8c0 2.26.62 4.47 1.8 6.4L3.02 29l6.98-1.8a13.2 13.2 0 0 0 6.02 1.49c7.18 0 13.02-5.74 13.02-12.8C29.04 8.74 23.2 3 16.02 3Zm0 23.52c-1.89 0-3.74-.5-5.36-1.46l-.39-.23-4.14 1.07 1.1-3.97-.26-.41a10.54 10.54 0 0 1-1.64-5.64c0-5.86 4.8-10.62 10.69-10.62s10.69 4.76 10.69 10.62-4.8 10.64-10.69 10.64Zm5.87-7.96c-.32-.16-1.9-.92-2.2-1.03-.29-.1-.5-.16-.72.16-.21.32-.83 1.03-1.01 1.24-.19.21-.38.24-.7.08-.32-.16-1.35-.49-2.57-1.57-.95-.84-1.59-1.88-1.78-2.2-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.71-.98-2.34-.26-.61-.52-.53-.72-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.12 1.08-1.12 2.63 0 1.55 1.15 3.05 1.31 3.26.16.21 2.26 3.4 5.48 4.77.77.33 1.36.52 1.83.67.77.24 1.47.21 2.02.13.62-.09 1.9-.77 2.17-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
