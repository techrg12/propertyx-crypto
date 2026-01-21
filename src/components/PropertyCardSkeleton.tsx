interface PropertyCardSkeletonProps {
  compact?: boolean;
}

export default function PropertyCardSkeleton({
  compact = false,
}: PropertyCardSkeletonProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 overflow-hidden">
      <div className="animate-pulse">
        {/* Image */}
        <div className={`w-full ${compact ? "h-40" : "h-48"} bg-gray-200 dark:bg-gray-700`} />

        <div className="p-5">
          {/* Title */}
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3" />

          {/* Location */}
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-5" />

          {/* Price lines */}
          <div className="flex items-baseline gap-2 mb-2">
            <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded w-28" />
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-12" />
          </div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-6" />

          {/* Button */}
          <div className="h-11 bg-gray-200 dark:bg-gray-700 rounded w-full" />
        </div>
      </div>
    </div>
  );
}

