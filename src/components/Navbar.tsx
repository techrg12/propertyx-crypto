import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCryptoPrices } from "../hooks/useCryptoPrices";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const { prices, isLoading } = useCryptoPrices();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hide Navbar on admin routes (admin pages use sidebar-only navigation)
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  // Initialize theme from localStorage or default to "light"
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") as
        | "light"
        | "dark"
        | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
    }
    return "light";
  });

  // Apply theme to document on mount and when theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMobileMenu();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* App Name */}
          <Link to="/" className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              PropertyX Crypto
            </h1>
          </Link>

          {/* Desktop Navigation Links and Theme Toggle */}
          <div className="hidden md:flex items-center space-x-3 sm:space-x-4">
            {/* Crypto Prices - Hidden on mobile, visible on desktop */}
            <div className="flex items-center space-x-3 text-xs">
              <div className="flex items-center space-x-1">
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  BTC:
                </span>
                {isLoading ? (
                  <span className="text-gray-400 dark:text-gray-500">...</span>
                ) : (
                  <span className="text-gray-900 dark:text-white font-semibold">
                    $
                    {prices.BTC.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  ETH:
                </span>
                {isLoading ? (
                  <span className="text-gray-400 dark:text-gray-500">...</span>
                ) : (
                  <span className="text-gray-900 dark:text-white font-semibold">
                    $
                    {prices.ETH.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4 sm:space-x-6">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className={`font-medium transition-all duration-200 hover:scale-105 ${
                  location.pathname === "/"
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                }`}
              >
                Home
              </Link>
              <Link
                to="/properties"
                onClick={closeMobileMenu}
                className={`font-medium transition-all duration-200 hover:scale-105 ${
                  location.pathname === "/properties" ||
                  location.pathname.startsWith("/properties/")
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                }`}
              >
                Properties
              </Link>
              {isAuthenticated ? (
                <>
                  {user?.role === "user" && (
                    <Link
                      to="/my-purchases"
                      onClick={closeMobileMenu}
                      className={`font-medium transition-all duration-200 hover:scale-105 ${
                        location.pathname === "/my-purchases"
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                      }`}
                    >
                      My Purchases
                    </Link>
                  )}
                  {user?.role === "admin" && (
                    <Link
                      to="/admin/create-property"
                      onClick={closeMobileMenu}
                      className={`font-medium transition-all duration-200 hover:scale-105 ${
                        location.pathname === "/admin/create-property"
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                      }`}
                    >
                      Create Property
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className={`font-medium transition-all duration-200 hover:scale-105 ${
                    location.pathname === "/login"
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                  }`}
                >
                  Login
                </Link>
              )}
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  // Moon icon for dark mode
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                ) : (
                  // Sun icon for light mode
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                // Close icon (X)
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
              ) : (
                // Hamburger icon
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
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {/* Crypto Prices in Mobile Menu */}
              <div className="flex items-center justify-between py-2 mb-2 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      BTC:
                    </span>
                    {isLoading ? (
                      <span className="text-gray-400 dark:text-gray-500">
                        ...
                      </span>
                    ) : (
                      <span className="text-gray-900 dark:text-white font-semibold">
                        $
                        {prices.BTC.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      ETH:
                    </span>
                    {isLoading ? (
                      <span className="text-gray-400 dark:text-gray-500">
                        ...
                      </span>
                    ) : (
                      <span className="text-gray-900 dark:text-white font-semibold">
                        $
                        {prices.ETH.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <Link
                to="/"
                onClick={closeMobileMenu}
                className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === "/"
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                Home
              </Link>
              <Link
                to="/properties"
                onClick={closeMobileMenu}
                className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === "/properties" ||
                  location.pathname.startsWith("/properties/")
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                Properties
              </Link>
              {isAuthenticated ? (
                <>
                  {user?.role === "user" && (
                    <Link
                      to="/my-purchases"
                      onClick={closeMobileMenu}
                      className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                        location.pathname === "/my-purchases"
                          ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      My Purchases
                    </Link>
                  )}
                  {user?.role === "admin" && (
                    <Link
                      to="/admin/create-property"
                      onClick={closeMobileMenu}
                      className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                        location.pathname === "/admin/create-property"
                          ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      Create Property
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-all duration-200 cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className={`block px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                    location.pathname === "/login"
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  Login
                </Link>
              )}
              {/* Theme Toggle in Mobile Menu */}
              <button
                onClick={toggleTheme}
                className="w-full text-left px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                    Dark Mode
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    Light Mode
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
