export function ProductSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 animate-pulse-slow">
      {/* Image placeholder */}
      <div className="w-full aspect-[4/3] bg-gray-200 rounded-lg mb-3" />

      {/* Title placeholder */}
      <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />

      {/* Price placeholder */}
      <div className="h-6 bg-gray-200 rounded w-1/2 mb-3" />

      {/* Button placeholder */}
      <div className="h-10 bg-gray-200 rounded-lg w-full" />
    </div>
  );
}
