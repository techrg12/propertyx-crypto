import { useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_MARKET_COINS,
  getBinanceTickerStreamOrNull,
  type MarketCoinConfig,
} from "../config/cryptoMarkets";

interface CryptoPrices {
  [symbol: string]: number;
}

interface UseCryptoPricesReturn {
  prices: CryptoPrices;
  isLoading: boolean;
  error: string | null;
}

function buildFallbackPrices(coins: MarketCoinConfig[]): CryptoPrices {
  return coins.reduce<CryptoPrices>((acc, coin) => {
    acc[coin.symbol] = coin.fallbackUsdPrice;
    return acc;
  }, {});
}

export function useCryptoPrices(
  coins: MarketCoinConfig[] = DEFAULT_MARKET_COINS
): UseCryptoPricesReturn {
  const streamsKey = useMemo(
    () =>
      coins
        .map(getBinanceTickerStreamOrNull)
        .filter((s): s is string => Boolean(s))
        .join("/"),
    [coins]
  );
  const fallbackPrices = useMemo(
    () => buildFallbackPrices(coins),
    [streamsKey, coins]
  );
  const streamToSymbol = useMemo(() => {
    const entries = coins
      .map((coin) => {
        const stream = getBinanceTickerStreamOrNull(coin);
        if (!stream) return null;
        return [stream, coin.symbol] as const;
      })
      .filter((x): x is readonly [string, string] => Boolean(x));
    return Object.fromEntries(entries) as Record<string, string>;
  }, [streamsKey, coins]);

  const [prices, setPrices] = useState<CryptoPrices>(() =>
    buildFallbackPrices(coins)
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const isMountedRef = useRef<boolean>(true);
  const activeConnIdRef = useRef<number>(0);
  const lastStreamsKeyRef = useRef<string>("");
  const fallbackPricesRef = useRef<CryptoPrices>(fallbackPrices);
  const streamToSymbolRef = useRef<Record<string, string>>(streamToSymbol);

  // Keep latest derived maps available to WS handlers without forcing re-connects.
  useEffect(() => {
    fallbackPricesRef.current = fallbackPrices;
  }, [fallbackPrices]);
  useEffect(() => {
    streamToSymbolRef.current = streamToSymbol;
  }, [streamToSymbol]);

  useEffect(() => {
    isMountedRef.current = true;

    // If all configured coins are static-only, skip WebSocket entirely.
    if (!streamsKey) {
      // Close any existing socket.
      if (wsRef.current) {
        try {
          wsRef.current.close(1000, "No dynamic streams");
        } catch {
          // ignore
        } finally {
          wsRef.current = null;
        }
      }
      setIsLoading(false);
      setError(null);
      setPrices(fallbackPricesRef.current);
      lastStreamsKeyRef.current = "";
      return () => {
        isMountedRef.current = false;
      };
    }

    // Guard against duplicate connections caused by re-renders or StrictMode.
    // Only (re)connect when streamsKey changes, and never allow overlapping sockets.
    const existing = wsRef.current;
    const existingIsUsable =
      existing &&
      (existing.readyState === WebSocket.CONNECTING ||
        existing.readyState === WebSocket.OPEN) &&
      lastStreamsKeyRef.current === streamsKey;

    if (existingIsUsable) {
      return () => {
        isMountedRef.current = false;
      };
    }

    // Close any previous connection before creating a new one.
    if (wsRef.current) {
      try {
        wsRef.current.close(1000, "Switching streams");
      } catch {
        // ignore
      } finally {
        wsRef.current = null;
      }
    }

    setIsLoading(true);
    setError(null);
    lastStreamsKeyRef.current = streamsKey;

    const connId = activeConnIdRef.current + 1;
    activeConnIdRef.current = connId;

    try {
      const wsUrl = `wss://stream.binance.com:9443/stream?streams=${streamsKey}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        if (!isMountedRef.current) return;
        if (activeConnIdRef.current !== connId) return;
        setIsLoading(false);
        setError(null);
      };

      ws.onmessage = (event) => {
        if (!isMountedRef.current) return;
        if (activeConnIdRef.current !== connId) return;

        try {
          const data = JSON.parse(event.data);

          // Binance combined stream format returns { stream: "btcusdt@ticker", data: {...} }
          if (data.stream && data.data) {
            const streamName = String(data.stream).toLowerCase();
            const tickerData = data.data;

            // Extract price from ticker data (c = last price)
            if (tickerData.c && typeof tickerData.c === "string") {
              const price = parseFloat(tickerData.c);

              if (!isNaN(price) && price > 0) {
                const symbol = streamToSymbolRef.current[streamName];
                if (symbol) {
                  setPrices((prevPrices) => {
                    if (prevPrices[symbol] === price) return prevPrices;
                    return { ...prevPrices, [symbol]: price };
                  });
                }
              }
            }
          }
        } catch {
          // Silently handle parsing errors - invalid messages are ignored
        }
      };

      ws.onerror = () => {
        if (!isMountedRef.current) return;
        if (activeConnIdRef.current !== connId) return;
        // Do not reconnect aggressively; use fallback prices.
        setIsLoading(false);
        setError(null);
        setPrices(fallbackPricesRef.current);
      };

      ws.onclose = () => {
        if (!isMountedRef.current) return;
        if (activeConnIdRef.current !== connId) return;
        // Do not auto-reconnect; use fallback prices.
        wsRef.current = null;
        setIsLoading(false);
        setError(null);
        setPrices(fallbackPricesRef.current);
      };
    } catch {
      if (isMountedRef.current && activeConnIdRef.current === connId) {
        setIsLoading(false);
        setError(null);
        setPrices(fallbackPricesRef.current);
      }
    }

    // Cleanup function
    return () => {
      isMountedRef.current = false;

      // Close WebSocket connection
      if (wsRef.current) {
        try {
          wsRef.current.close(1000, "Component unmounted");
        } catch {
          // ignore
        } finally {
          wsRef.current = null;
        }
      }
    };
  }, [streamsKey]); // Connect only when stream set changes

  return { prices, isLoading, error };
}
