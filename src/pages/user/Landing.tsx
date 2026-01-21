import { useNavigate } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function Landing() {
  usePageTitle("Home");
  const navigate = useNavigate();

  const handleViewProperties = () => {
    navigate("/properties");
  };

  const handleScrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Buy Property Using Crypto
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 px-4">
          Experience the future of real estate transactions. Purchase premium
          properties securely and transparently using cryptocurrency. Fast,
          secure, and borderless property investments.
        </p>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 px-4">
          PropertyX Crypto is a demo marketplace that showcases a clean, modern
          flow for browsing listings, viewing live crypto-based pricing, and
          simulating purchases—alongside an admin panel for managing inventory.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
          <button
            onClick={handleViewProperties}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-95 cursor-pointer"
          >
            View Properties
          </button>
          <button
            onClick={handleScrollToHowItWorks}
            className="w-full sm:w-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-semibold py-3 px-8 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-95 cursor-pointer"
          >
            How It Works
          </button>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Secure Feature */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-indigo-600 dark:text-indigo-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Secure
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Blockchain-powered security ensures your transactions are safe and
              tamper-proof.
            </p>
          </div>

          {/* Fast Feature */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-indigo-600 dark:text-indigo-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Fast
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Complete property purchases in minutes, not weeks. No lengthy
              paperwork delays.
            </p>
          </div>

          {/* Transparent Feature */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-indigo-600 dark:text-indigo-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Transparent
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              All transactions are recorded on the blockchain, providing
              complete transparency and traceability.
            </p>
          </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-14 md:py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              How It Works
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              A simple, demo-friendly flow designed to showcase a modern React
              UI with clean state management and simulated transactions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Browse Listings",
                desc: "Explore properties with clear crypto pricing and an estimated USD value for quick comparison.",
              },
              {
                step: "02",
                title: "Open Details",
                desc: "Review location, description, and see live price-based calculations for BTC/ETH display.",
              },
              {
                step: "03",
                title: "Simulate Purchase",
                desc: "Confirm a purchase in a modal—stored locally to demonstrate a full user journey.",
              },
              {
                step: "04",
                title: "Admin Management",
                desc: "Admins can create, edit, and delete properties using a clean table-based management view.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    Step {item.step}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Demo Flow
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Key Features
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Built to demonstrate modern frontend patterns: routing, protected
              views, real-time data display, and clean UI components.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Real-Time Crypto Display",
                desc: "Live BTC/ETH prices via WebSocket for display-only UX and instant recalculations.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8L9 19l-4-4-2 2"
                  />
                ),
              },
              {
                title: "Role-Based Access",
                desc: "Admin and user experiences are separated using protected routes and tailored layouts.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 2c-3.866 0-7 1.79-7 4v2h14v-2c0-2.21-3.134-4-7-4z"
                  />
                ),
              },
              {
                title: "Admin CRUD Management",
                desc: "Create, edit, and delete properties with a compact management table and confirmations.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6M7 8h10M5 6h14v16H5V6z"
                  />
                ),
              },
              {
                title: "Validated Forms",
                desc: "Schema-driven validation using react-hook-form + Yup with inline feedback.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5h6a2 2 0 012 2v14l-5-3-5 3V7a2 2 0 012-2z"
                  />
                ),
              },
              {
                title: "Local Persistence (Demo)",
                desc: "Properties and purchases are stored in localStorage to simulate a full product flow.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 7h16M4 11h16M4 15h16M4 19h16"
                  />
                ),
              },
              {
                title: "Modern, Responsive UI",
                desc: "Tailwind-based layout with dark mode support and mobile-friendly navigation patterns.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 8h10M7 12h6m-6 4h10M5 6h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
                  />
                ),
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-indigo-600 dark:text-indigo-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {f.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why PropertyX Crypto */}
      <section className="py-14 md:py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Why PropertyX Crypto?
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300">
                This project is designed as a professional demo/assignment to
                highlight practical product thinking and a clean frontend
                architecture—without relying on a backend.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Clear separation of concerns:
                    </span>{" "}
                    user pages vs admin pages, each with its own navigation
                    patterns.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Real-time integration:
                    </span>{" "}
                    Binance WebSocket pricing for BTC/ETH display to emulate live
                    market conditions.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Frontend-only persistence:
                    </span>{" "}
                    localStorage for purchases and properties to demonstrate
                    end-to-end flows.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Architecture (High-Level)
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                The app is intentionally modular to keep UI, state, and storage
                responsibilities easy to understand and extend.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex w-6 h-6 rounded-md bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold">
                    UI
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Pages + Components
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      User and admin UIs are split into dedicated folders and
                      layouts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex w-6 h-6 rounded-md bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold">
                    RT
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      WebSocket Hook
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Real-time BTC/ETH values for display-only conversion and
                      UX feedback.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex w-6 h-6 rounded-md bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold">
                    LS
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Storage Utilities
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Centralized property CRUD and simulated purchases using
                      localStorage.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex w-6 h-6 rounded-md bg-indigo-100 dark:bg-indigo-900/30 items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold">
                    RB
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Auth + Protected Routes
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Demo auth with role checks to keep admin features gated.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-indigo-600 dark:bg-indigo-700 px-6 sm:px-10 py-10 sm:py-12 text-center shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to explore properties priced in crypto?
            </h2>
            <p className="mt-3 text-indigo-100 max-w-2xl mx-auto">
              Browse the marketplace, open a listing, and see how live BTC/ETH
              values influence the displayed USD estimate.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleViewProperties}
                className="w-full sm:w-auto bg-white text-indigo-700 font-semibold py-3 px-8 rounded-lg hover:bg-indigo-50 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600 active:scale-95 cursor-pointer"
              >
                Go to Properties
              </button>
              <button
                onClick={handleScrollToHowItWorks}
                className="w-full sm:w-auto bg-indigo-500/20 text-white font-semibold py-3 px-8 rounded-lg border border-indigo-300/40 hover:bg-indigo-500/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600 active:scale-95 cursor-pointer"
              >
                Review How It Works
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
