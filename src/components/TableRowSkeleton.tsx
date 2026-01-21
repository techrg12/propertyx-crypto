interface TableRowSkeletonProps {
  columns?: number;
}

export default function TableRowSkeleton({ columns = 6 }: TableRowSkeletonProps) {
  const cols = Array.from({ length: columns });

  return (
    <tr className="animate-pulse">
      {cols.map((_, idx) => {
        const isActions = idx === columns - 1;
        return (
          <td
            // eslint-disable-next-line react/no-array-index-key
            key={idx}
            className={`px-6 py-4 ${isActions ? "text-right" : "text-left"}`}
          >
            {isActions ? (
              <div className="flex items-center justify-end gap-2">
                <div className="h-5 w-5 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-5 w-5 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            ) : (
              <div
                className={`h-4 bg-gray-200 dark:bg-gray-700 rounded ${
                  idx === 0 ? "w-40" : idx === 1 ? "w-32" : "w-20"
                }`}
              />
            )}
          </td>
        );
      })}
    </tr>
  );
}

