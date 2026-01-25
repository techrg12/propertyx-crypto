import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Property } from "../../data/mockProperties";
import BuyPropertyModal from "../../components/BuyPropertyModal";
import EmptyState from "../../components/EmptyState";
import { useCryptoPrices } from "../../hooks/useCryptoPrices";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getPropertyById } from "../../utils/propertyStorage";
import { DEFAULT_PROPERTY_IMAGE } from "../../utils/imageFallback";

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [property, setProperty] = useState<Property | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const { prices } = useCryptoPrices();
  const [imageSrc, setImageSrc] = useState<string>(DEFAULT_PROPERTY_IMAGE);

  // Update page title with property title when available
  usePageTitle(property ? property.title : "Property Details");

  // Calculate live USD value based on current crypto prices
  const liveFiatValue = useMemo(() => {
    if (!property) return 0;
    const cryptoType = property.crypto.toUpperCase();
    const livePrice = prices[cryptoType] ?? 0;
    return property.cryptoPrice * livePrice;
  }, [property, prices]);

  // Load property by id from storage
  useEffect(() => {
    if (id) {
      const found = getPropertyById(id);
      const t = setTimeout(() => {
        setProperty(found);
        setImageSrc(found?.image?.trim() ? found.image : DEFAULT_PROPERTY_IMAGE);
        setIsLoading(false);
      }, 450);
      return () => clearTimeout(t);
    }
    setIsLoading(false);
  }, [id]);

  // Handle invalid property id
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button (skeleton placeholder spacing) */}
        <div className="mb-4 sm:mb-6 h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Image skeleton */}
          <div className="w-full order-1">
            <div className="w-full h-64 sm:h-80 md:h-96 lg:h-125 rounded-lg overflow-hidden shadow-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
          </div>

          {/* Text skeleton */}
          <div className="flex flex-col order-2">
            <div className="mb-4 sm:mb-6 animate-pulse">
              <div className="h-9 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3" />
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 animate-pulse">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20 mb-2" />
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <div className="h-9 bg-gray-200 dark:bg-gray-700 rounded w-32" />
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16" />
                  </div>
                </div>
                <div className="flex-1 sm:flex-initial">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2" />
                  <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded w-28" />
                </div>
              </div>
            </div>

            <div className="mb-6 sm:mb-8 animate-pulse">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-28 mb-3" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-11/12 mb-2" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-10/12" />
            </div>

            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-full sm:w-72 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EmptyState
          title="Property not found"
          description="The property you're looking for doesn't exist or has been removed."
          ctaLabel="Browse Properties"
          ctaTo="/properties"
        />
      </div>
    );
  }

  const handleBuyClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 sm:mb-6 flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 text-sm sm:text-base"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back
        </button>

        {/* Property Details - Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Property Image - Left on desktop, top on mobile */}
          <div className="w-full order-1">
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-125 rounded-lg overflow-hidden shadow-lg">
              <img
                src={imageSrc}
                alt={property.title}
                loading="lazy"
                onError={() => setImageSrc(DEFAULT_PROPERTY_IMAGE)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Property Details - Right on desktop, bottom on mobile */}
          <div className="flex flex-col order-2">
            {/* Title and Location */}
            <div className="mb-4 sm:mb-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 wrap-break-word">
                {property.title}
              </h1>
              <div className="flex items-center text-gray-600 dark:text-gray-400 text-base sm:text-lg">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2 shrink-0"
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
                <span className="wrap-break-word">{property.location}</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 sm:gap-4">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Price
                  </p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white wrap-break-word">
                      {property.cryptoPrice.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="text-xl sm:text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
                      {property.crypto}
                    </span>
                  </div>
                </div>
                <div className="text-left sm:text-right flex-1 sm:flex-initial">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Estimated Value (Live)
                  </p>
                  <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white wrap-break-word">
                    $
                    {liveFiatValue.toLocaleString("en-US", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">
                Description
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed wrap-break-word">
                {property.description}
              </p>
            </div>

            {/* Buy Button */}
            <button
              onClick={handleBuyClick}
              className="w-full sm:w-auto sm:max-w-xs bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 active:scale-[0.98] text-base sm:text-lg cursor-pointer"
            >
              Buy with Crypto
            </button>
          </div>
        </div>
      </div>

      {/* Buy Property Modal */}
      <BuyPropertyModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        property={property}
      />
    </>
  );
}
