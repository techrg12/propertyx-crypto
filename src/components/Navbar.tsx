import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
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

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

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

  const isPropertiesRoute =
    location.pathname === "/properties" ||
    location.pathname.startsWith("/properties/");

  const desktopNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      "text-sm font-semibold transition-colors duration-150 px-3 py-2 rounded-full",
      isActive
        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800/60",
    ].join(" ");

  const mobileNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      "h-11 flex items-center px-4 rounded-lg text-base font-semibold transition-colors duration-150",
      isActive
        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
        : "text-gray-800 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-800/60",
    ].join(" ");

  const mobileMenuOverlay = isMobileMenuOpen ? (
    <div
      className="fixed inset-0 z-[9999] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={closeMobileMenu}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Fullscreen Panel */}
      <div className="absolute inset-0 bg-white dark:bg-gray-900">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-gray-200/80 dark:border-gray-700/70">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm ring-1 ring-black/5">
                <span className="text-sm font-bold tracking-tight">PX</span>
              </span>
              <div className="leading-tight">
                <div className="text-[15px] font-semibold text-gray-900 dark:text-white">
                  PropertyX
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 -mt-0.5">
                  Menu
                </div>
              </div>
            </div>

            <button
              onClick={closeMobileMenu}
              className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <nav className="space-y-2">
              <NavLink to="/" end onClick={closeMobileMenu} className={mobileNavLinkClassName}>
                Home
              </NavLink>
              <NavLink
                to="/properties"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  mobileNavLinkClassName({ isActive: isActive || isPropertiesRoute })
                }
              >
                Properties
              </NavLink>

              {isAuthenticated && user?.role === "user" && (
                <NavLink
                  to="/my-purchases"
                  onClick={closeMobileMenu}
                  className={mobileNavLinkClassName}
                >
                  My Purchases
                </NavLink>
              )}

              <button
                onClick={toggleTheme}
                className="h-11 w-full flex items-center justify-between px-4 rounded-lg text-base font-semibold text-gray-800 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-800/60 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                <span>Theme</span>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {theme === "light" ? "Light" : "Dark"}
                </span>
              </button>
            </nav>

            {/* Bottom actions */}
            <div className="mt-8 pt-6 border-t border-gray-200/80 dark:border-gray-700/70">
              {!isAuthenticated ? (
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="h-11 w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 text-base font-semibold text-white hover:bg-indigo-700 transition-colors"
                >
                  Sign in
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="h-11 w-full inline-flex items-center justify-center rounded-lg border border-red-200/80 dark:border-red-900/40 bg-white dark:bg-gray-900 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-semibold cursor-pointer"
                >
                  Sign out
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-200/80 dark:border-gray-700/70 bg-white/80 dark:bg-gray-900/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm ring-1 ring-black/5">
                <span className="text-sm font-bold tracking-tight">PX</span>
              </span>
              <div className="leading-tight">
                <div className="text-[15px] font-semibold text-gray-900 dark:text-white group-hover:text-gray-900">
                  PropertyX
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 -mt-0.5">
                  Crypto Marketplace
                </div>
              </div>
            </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-6">
              <NavLink
                to="/"
                end
                onClick={closeMobileMenu}
                className={desktopNavLinkClassName}
              >
                Home
              </NavLink>
              <NavLink
                to="/properties"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  desktopNavLinkClassName({ isActive: isActive || isPropertiesRoute })
                }
              >
                Properties
              </NavLink>
              {isAuthenticated && user?.role === "user" && (
                <NavLink
                  to="/my-purchases"
                  onClick={closeMobileMenu}
                  className={desktopNavLinkClassName}
                >
                  My Purchases
                </NavLink>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isAuthenticated && user?.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="hidden lg:inline-flex items-center rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-900/40 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors"
                >
                  Admin
                </Link>
              )}

              {!isAuthenticated ? (
                <Link
                  to="/login"
                  className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  Sign in
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-900/40 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors cursor-pointer"
                >
                  Sign out
                </button>
              )}

              <button
                onClick={toggleTheme}
                className="ml-1 inline-flex items-center justify-center h-10 w-10 rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-900/40 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-900/40 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              )}
            </button>

            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-900/40 text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-900 transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      </nav>

      {isMobileMenuOpen && typeof document !== "undefined"
        ? createPortal(mobileMenuOverlay, document.body)
        : null}
    </>
  );
}
