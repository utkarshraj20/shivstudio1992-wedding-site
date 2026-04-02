type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="text-sm uppercase tracking-[0.35em] text-accent">
        {eyebrow}
      </p>
      <h1 className="mt-5 font-serif text-4xl text-white md:text-6xl">
        {title}
      </h1>
      <p className="mt-5 text-base leading-8 text-slate-300">{description}</p>
    </div>
  );
}
