import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* App Name and Description */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/">
              <h2 className="text-2xl font-bold text-white mb-3 hover:text-indigo-400 transition-colors cursor-pointer">
                PropertyX
              </h2>
            </Link>
            <p className="text-gray-400 dark:text-gray-500 max-w-md">
              Your trusted platform for purchasing real estate properties using
              cryptocurrency. Explore premium properties and invest in the
              future of real estate transactions.
            </p>
          </div>

          {/* Navigation Link */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 dark:text-gray-500 hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/properties"
                  className="text-gray-400 dark:text-gray-500 hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-400 dark:text-gray-500 hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-600 text-center mb-4">
          This is a demo application. No real transactions are performed.
        </p>

        {/* Copyright */}
        <div className="border-t border-gray-800 dark:border-gray-700 pt-6">
          <p className="text-sm text-gray-500 dark:text-gray-600 text-center">
            © {currentYear} PropertyX. All rights reserved.
          </p>
        </div>

        <p className="mt-2 text-xs text-gray-500 dark:text-gray-600 text-center">
          Built by Rohit Gautam
        </p>
      </div>
    </footer>
  );
}
