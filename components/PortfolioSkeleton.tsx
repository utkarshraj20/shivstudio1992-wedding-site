export default function PortfolioSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`${index + 1}`}
          className="h-96 animate-pulse rounded-[2rem] bg-white/5"
        />
      ))}
    </div>
  );
}
