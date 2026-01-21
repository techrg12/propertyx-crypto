import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Property } from "../../data/mockProperties";
import { usePageTitle } from "../../hooks/usePageTitle";
import EmptyState from "../../components/EmptyState";

interface Purchase {
  property: Property;
  purchaseDate: string;
  totalPaid: number;
  crypto: string;
}

const STORAGE_KEY = "propertyx_purchases";

export default function MyPurchases() {
  usePageTitle("My Purchases");
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load purchases from localStorage
    const storedPurchases = localStorage.getItem(STORAGE_KEY);
    let parsedPurchases: Purchase[] = [];
    if (storedPurchases) {
      try {
        parsedPurchases = JSON.parse(storedPurchases) as Purchase[];
      } catch (error) {
        console.error("Error loading purchases:", error);
      }
    }

    const t = setTimeout(() => {
      setPurchases(parsedPurchases);
      setIsLoading(false);
    }, 450);

    return () => clearTimeout(t);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          My Purchases
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          View your property purchase history
        </p>
      </div>

      {/* Purchases List */}
      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={`purchase-skel-${idx}`}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 overflow-hidden"
            >
              <div className="p-6 animate-pulse">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-3" />
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-3" />
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-40" />
                  </div>
                  <div className="sm:text-right">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2 sm:ml-auto" />
                    <div className="flex items-baseline gap-2 sm:justify-end">
                      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24" />
                      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-14" />
                    </div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-28 mt-3 sm:ml-auto" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : purchases.length === 0 ? (
        <EmptyState
          title="No purchases yet"
          description="You haven't made any property purchases. Browse properties to make your first purchase."
          ctaLabel="Browse Properties"
          ctaTo="/properties"
        />
      ) : (
        <div className="space-y-4">
          {purchases.map((purchase, index) => (
            <div
              key={`${purchase.property.id}-${index}`}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 overflow-hidden hover:shadow-lg dark:hover:shadow-gray-900 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Property Info */}
                  <div className="flex-1">
                    <Link
                      to={`/properties/${purchase.property.id}`}
                      className="block group"
                    >
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {purchase.property.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center">
                        <svg
                          className="w-4 h-4 mr-1.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {purchase.property.location}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Purchased on {formatDate(purchase.purchaseDate)}
                      </p>
                    </Link>
                  </div>

                  {/* Price Info */}
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Total Paid
                      </p>
                      <div className="flex items-baseline gap-2 sm:justify-end">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          {purchase.totalPaid.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                        <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                          {purchase.crypto}
                        </span>
                      </div>
                    </div>
                    <Link
                      to={`/properties/${purchase.property.id}`}
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
