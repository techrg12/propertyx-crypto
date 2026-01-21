import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { Property } from "../data/mockProperties";

interface BuyPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property | null;
}

export default function BuyPropertyModal({
  isOpen,
  onClose,
  property,
}: BuyPropertyModalProps) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset states when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setIsLoading(false);
      setIsSuccess(false);
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !property) {
    return null;
  }

  const platformFeePercentage = 2;
  const platformFee = (property.cryptoPrice * platformFeePercentage) / 100;
  const totalPayable = property.cryptoPrice + platformFee;

  const handleConfirm = () => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      onClose();
      navigate("/login");
      return;
    }

    // Frontend-only simulation - no API calls
    setIsLoading(true);

    // Simulate API call with loading state
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      console.log("Purchase confirmed for property:", property.id);
      console.log("Total payable:", totalPayable, property.crypto);

      // Save purchase to localStorage
      const STORAGE_KEY = "propertyx_purchases";
      const existingPurchases = localStorage.getItem(STORAGE_KEY);
      const purchases = existingPurchases ? JSON.parse(existingPurchases) : [];

      const newPurchase = {
        property: property,
        purchaseDate: new Date().toISOString(),
        totalPaid: totalPayable,
        crypto: property.crypto,
      };

      purchases.push(newPurchase);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));

      // Close modal after showing success message
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent closing during loading or success states
    if (e.target === e.currentTarget && !isLoading && !isSuccess) {
      onClose();
    }
  };

  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent clicks inside modal from closing it
    e.stopPropagation();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleOverlayClick}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl dark:shadow-gray-900/50 max-w-md w-full max-h-[90vh] overflow-y-auto transition-all duration-300"
        onClick={handleModalClick}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Confirm Purchase
          </h2>
          <button
            onClick={onClose}
            disabled={isLoading || isSuccess}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            aria-label="Close modal"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-6 py-6">
          {/* Success Message */}
          {isSuccess && (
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
                  Property purchase request submitted successfully
                </p>
              </div>
            </div>
          )}

          {/* Property Details */}
          {!isSuccess && (
            <>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {property.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex items-center">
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

              {/* Price Breakdown */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-6">
                <div className="space-y-3">
                  {/* Base Price */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Property Price
                    </span>
                    <div className="text-right">
                      <span className="text-gray-900 dark:text-white font-semibold">
                        {property.cryptoPrice.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{" "}
                        {property.crypto}
                      </span>
                    </div>
                  </div>

                  {/* Platform Fee */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Platform Fee ({platformFeePercentage}%)
                    </span>
                    <div className="text-right">
                      <span className="text-gray-900 dark:text-white font-semibold">
                        {platformFee.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{" "}
                        {property.crypto}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-300 dark:border-gray-600 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        Total Payable
                      </span>
                      <div className="text-right">
                        <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                          {totalPayable.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{" "}
                          {property.crypto}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        {!isSuccess && (
          <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex gap-3 mb-2">
              <button
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-[1.02] hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 hover:scale-[1.02] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center active:scale-[0.98] cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                    Processing...
                  </>
                ) : (
                  "Confirm"
                )}
              </button>
            </div>
            {/* Disclaimer */}
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              This is a simulated transaction. No real payment is made.
            </p>
          </div>
        )}
      </div>
    </div>
  );

  // Render modal using portal to document body to ensure it's above all content
  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }

  return null;
}
