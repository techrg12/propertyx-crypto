import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import type { Property } from "../../data/mockProperties";
import {
  propertySchema,
  type PropertyFormData,
} from "../../schemas/propertySchema";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getAllProperties, addProperty } from "../../utils/propertyStorage";

export default function CreateProperty() {
  usePageTitle("Create Property");
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PropertyFormData>({
    resolver: yupResolver(propertySchema),
    defaultValues: {
      title: "",
      location: "",
      image: "",
      crypto: "BTC",
      cryptoPrice: undefined,
      description: "",
    },
  });

  const generatePropertyId = (): string => {
    // Get existing properties
    const allProperties = getAllProperties();

    // Generate new ID based on count
    const nextNumber = allProperties.length + 1;
    return `prop-${String(nextNumber).padStart(3, "0")}`;
  };

  const onSubmit = async (data: PropertyFormData) => {
    try {
      // Calculate estimated fiat value based on crypto price and default rates
      // Using approximate rates: BTC ~$45,000, ETH ~$2,800
      const defaultRates = {
        BTC: 45000,
        ETH: 2800,
      };
      const estimatedFiatValue =
        data.cryptoPrice *
        (defaultRates[data.crypto as keyof typeof defaultRates] || 45000);

      // Create property object
      const newProperty: Property = {
        id: generatePropertyId(),
        title: data.title.trim(),
        location: data.location.trim(),
        image: data.image.trim(),
        crypto: data.crypto,
        cryptoPrice: data.cryptoPrice,
        estimatedFiatValue: estimatedFiatValue,
        description: data.description.trim(),
      };

      // Add property using unified storage
      addProperty(newProperty);

      // Show success message
      setShowSuccess(true);

      // Reset form
      reset();

      // Redirect to admin properties page after 1.5 seconds
      setTimeout(() => {
        navigate("/admin/properties");
      }, 1500);
    } catch (error) {
      console.error("Error creating property:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Create New Property
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Add a new property to the marketplace
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-green-600 dark:text-green-400 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <p className="text-green-800 dark:text-green-300 font-semibold">
              Property created successfully!
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Property Title *
          </label>
          <input
            type="text"
            id="title"
            {...register("title")}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
              errors.title
                ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                : "border-gray-300 dark:border-gray-700"
            }`}
            placeholder="e.g., Luxury Penthouse in Manhattan"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Location *
          </label>
          <input
            type="text"
            id="location"
            {...register("location")}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
              errors.location
                ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                : "border-gray-300 dark:border-gray-700"
            }`}
            placeholder="e.g., New York, NY, USA"
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.location.message}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label
            htmlFor="image"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Image URL *
          </label>
          <input
            type="url"
            id="image"
            {...register("image")}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
              errors.image
                ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                : "border-gray-300 dark:border-gray-700"
            }`}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.image.message}
            </p>
          )}
        </div>

        {/* Crypto Type and Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="crypto"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Cryptocurrency Type *
            </label>
            <select
              id="crypto"
              {...register("crypto")}
              className={`w-full px-4 py-3 border
                 rounded-lg bg-white dark:bg-gray-800
                  text-gray-900
                   dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                    webkit-appearance-none appearance-none
                   ${
                     errors.crypto
                       ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                       : "border-gray-300 dark:border-gray-700"
                   }`}
            >
              <option value="BTC">Bitcoin (BTC)</option>
              <option value="ETH">Ethereum (ETH)</option>
            </select>
            {errors.crypto && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.crypto.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cryptoPrice"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Crypto Price *
            </label>
            <input
              type="number"
              id="cryptoPrice"
              {...register("cryptoPrice")}
              min="0"
              step="0.01"
              className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
                errors.cryptoPrice
                  ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                  : "border-gray-300 dark:border-gray-700"
              }`}
              placeholder="0.00"
            />
            {errors.cryptoPrice && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.cryptoPrice.message}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Description *
          </label>
          <textarea
            id="description"
            {...register("description")}
            rows={6}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-vertical ${
              errors.description
                ? "border-red-300 dark:border-red-700 focus:ring-red-500"
                : "border-gray-300 dark:border-gray-700"
            }`}
            placeholder="Describe the property features, amenities, and highlights..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating...
              </>
            ) : (
              "Create Property"
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/properties")}
            className="flex-1 sm:flex-initial px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
