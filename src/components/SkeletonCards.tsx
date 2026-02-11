export default function SkeletonCards({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(count)].map((_, index) => (
        <div
          key={index}
          className="light:bg-neutral-100 dark:bg-neutral-700 rounded-lg aspect-ratio-2/1 md:aspect-ratio-square animate-pulse"
          style={{ animationDelay: `${index * 200}ms` }}
        ></div>
      ))}
    </div>
  );
}
