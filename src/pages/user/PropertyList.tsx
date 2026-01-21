import { useState, useEffect } from "react";
import PropertyCard from "../../components/PropertyCard";
import PropertyCardSkeleton from "../../components/PropertyCardSkeleton";
import EmptyState from "../../components/EmptyState";
import type { Property } from "../../data/mockProperties";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getAllProperties } from "../../utils/propertyStorage";

export default function PropertyList() {
  usePageTitle("Properties");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 6;

  // Load properties from storage on mount
  useEffect(() => {
    const properties = getAllProperties();
    const t = setTimeout(() => {
      setAllProperties(properties);
      setIsLoading(false);
    }, 450);

    return () => clearTimeout(t);
  }, []);

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleBuyClick = (property: Property) => {
    console.log("Buy clicked for property:", property.id);
    // TODO: Implement buy functionality
  };

  // Filter properties based on search query (case-insensitive)
  const filteredProperties = allProperties.filter((property) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;

    const titleMatch = property.title.toLowerCase().includes(query);
    const locationMatch = property.location.toLowerCase().includes(query);

    return titleMatch || locationMatch;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top of grid
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Available Properties
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Browse our collection of properties available for purchase with
          cryptocurrency
        </p>
      </div>

      {/* Search Input */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by property name or location"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: itemsPerPage }).map((_, idx) => (
              <PropertyCardSkeleton key={`property-skel-${idx}`} />
            ))
          : paginatedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onBuyClick={handleBuyClick}
              />
            ))}
      </div>

      {/* Empty State (if no properties match search) */}
      {!isLoading && filteredProperties.length === 0 && (
        <EmptyState
          title={
            searchQuery.trim()
              ? "No properties found"
              : "No properties available"
          }
          description={
            searchQuery.trim()
              ? "Try a different keyword or clear your search to see all listings."
              : "There are currently no listings to display."
          }
          ctaLabel={searchQuery.trim() ? "Clear search" : undefined}
          onCtaClick={
            searchQuery.trim()
              ? () => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }
              : undefined
          }
        />
      )}

      {/* Pagination Controls */}
      {!isLoading && filteredProperties.length > 0 && totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-2">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent cursor-pointer"
          >
            Previous
          </button>

          {/* Page Number Buttons */}
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer ${
                  currentPage === page
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
