import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Property } from "../data/mockProperties";
import BuyPropertyModal from "./BuyPropertyModal";
import { useCryptoPrices } from "../hooks/useCryptoPrices";
import { DEFAULT_PROPERTY_IMAGE } from "../utils/imageFallback";

interface PropertyCardProps {
  property: Property;
  onBuyClick?: (property: Property) => void;
}

export default function PropertyCard({
  property,
  onBuyClick,
}: PropertyCardProps) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { prices } = useCryptoPrices();
  const [imageSrc, setImageSrc] = useState<string>(
    property.image?.trim() ? property.image : DEFAULT_PROPERTY_IMAGE
  );

  useEffect(() => {
    setImageSrc(property.image?.trim() ? property.image : DEFAULT_PROPERTY_IMAGE);
  }, [property.image]);

  // Calculate live USD value based on current crypto prices
  const liveFiatValue = useMemo(() => {
    const cryptoType = property.crypto.toUpperCase();
    const livePrice = prices[cryptoType] ?? 0;
    return property.cryptoPrice * livePrice;
  }, [property.cryptoPrice, property.crypto, prices]);

  const handleCardClick = () => {
    navigate(`/properties/${property.id}`);
  };

  const handleBuyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Stop event propagation to prevent card navigation
    e.stopPropagation();
    // Call optional callback if provided
    if (onBuyClick) {
      onBuyClick(property);
    }
    // Open the modal
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 overflow-hidden hover:shadow-xl dark:hover:shadow-gray-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      {/* Property Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={imageSrc}
          alt={property.title}
          loading="lazy"
          onError={() => setImageSrc(DEFAULT_PROPERTY_IMAGE)}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Property Details */}
      <div className="p-6">
        {/* Title and Location */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
            {property.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center">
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
            {property.location}
          </p>
        </div>

        {/* Crypto Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {property.cryptoPrice.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
              {property.crypto}
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            ≈ $
            {liveFiatValue.toLocaleString("en-US", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </p>
        </div>

        {/* Buy with Crypto Button */}
        <button
          onClick={handleBuyClick}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.98] cursor-pointer"
        >
          Buy with Crypto
        </button>
      </div>

      {/* Buy Property Modal */}
      <BuyPropertyModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        property={property}
      />
    </div>
  );
}
