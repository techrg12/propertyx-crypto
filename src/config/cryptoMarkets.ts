export type MarketQuoteCurrency = "USDT";

export interface MarketCoinConfig {
  /** Display symbol used across the app (also used as prices key). */
  symbol: string;
  /** Binance base asset symbol (e.g. BTC, ETH, SOL). */
  baseAsset: string;
  /** Quote asset symbol (default: USDT). */
  quoteAsset: MarketQuoteCurrency;
  /**
   * Optional Binance stream override.
   * - Set to a string like "btcusdt@ticker" to override the default stream.
   * - Set to null to disable WebSocket updates for this coin (static fallback only).
   */
  binanceStream?: string | null;
  /** Fallback price in USD used when WS is unavailable. */
  fallbackUsdPrice: number;
  /** Number formatting for USD price display. */
  usdMaxFractionDigits: number;
}

export const DEFAULT_MARKET_COINS: MarketCoinConfig[] = [
  {
    symbol: "BTC",
    baseAsset: "BTC",
    quoteAsset: "USDT",
    fallbackUsdPrice: 45000,
    usdMaxFractionDigits: 0,
  },
  {
    symbol: "ETH",
    baseAsset: "ETH",
    quoteAsset: "USDT",
    fallbackUsdPrice: 2800,
    usdMaxFractionDigits: 0,
  },
  // To add more coins, append:
  // {
  //   symbol: "SOL",
  //   baseAsset: "SOL",
  //   quoteAsset: "USDT",
  //   fallbackUsdPrice: 140,
  //   usdMaxFractionDigits: 2,
  // },
  // {
  //   // Stable coins can be shown as static fallback (no Binance stream).
  //   symbol: "USDT",
  //   baseAsset: "USDT",
  //   quoteAsset: "USDT",
  //   binanceStream: null,
  //   fallbackUsdPrice: 1,
  //   usdMaxFractionDigits: 2,
  // },
];

export function getBinanceTickerStreamOrNull(
  coin: MarketCoinConfig
): string | null {
  if (coin.binanceStream === null) return null;
  if (typeof coin.binanceStream === "string") return coin.binanceStream.toLowerCase();
  return `${coin.baseAsset}${coin.quoteAsset}`.toLowerCase() + "@ticker";
}

