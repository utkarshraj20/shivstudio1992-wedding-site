import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm uppercase tracking-[0.4em] text-accent">404</p>
      <h1 className="mt-6 font-serif text-5xl text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-300">
        The page you are looking for may have moved. Head back home to continue
        exploring Shiv Studio 1992.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950"
      >
        Back Home
      </Link>
    </section>
  );
}
