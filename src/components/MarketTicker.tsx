import { DEFAULT_MARKET_COINS, type MarketCoinConfig } from "../config/cryptoMarkets";
import { useCryptoPrices } from "../hooks/useCryptoPrices";

function formatUsd(value: number, maxFractionDigits: number) {
  return value.toLocaleString("en-US", { maximumFractionDigits: maxFractionDigits });
}

interface MarketTickerProps {
  coins?: MarketCoinConfig[];
}

export default function MarketTicker({ coins = DEFAULT_MARKET_COINS }: MarketTickerProps) {
  const { prices, isLoading } = useCryptoPrices(coins);

  return (
    <div
      className="fixed top-16 left-0 right-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-700/80 shadow-sm h-10"
      aria-label="Market prices"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
        {/* Edge fades for nicer horizontal scroll */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white dark:from-gray-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white dark:from-gray-900 to-transparent" />

        <div className="h-full flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar">
          <div className="flex items-center gap-2 pr-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60 rounded-full px-2 py-1">
              <svg
                className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3v18h18M7 14l3-3 3 3 7-7"
                />
              </svg>
              Market
            </span>
          </div>

          {coins.map((coin) => {
            const value = prices[coin.symbol] ?? coin.fallbackUsdPrice;
            return (
              <div
                key={coin.symbol}
                className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700/60"
              >
                <span className="text-[11px] font-semibold tracking-wide text-gray-700 dark:text-gray-300">
                  {coin.symbol}
                </span>
                {isLoading ? (
                  <span className="inline-block w-14 h-3 rounded bg-gray-200/80 dark:bg-gray-700/60 animate-pulse" />
                ) : (
                  <span className="text-[11px] font-semibold tabular-nums text-gray-900 dark:text-white">
                    ${formatUsd(value, coin.usdMaxFractionDigits)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

