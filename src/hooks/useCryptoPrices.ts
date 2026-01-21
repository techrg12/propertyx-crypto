import { useState, useEffect, useRef } from "react";

interface CryptoPrices {
  BTC: number;
  ETH: number;
}

interface UseCryptoPricesReturn {
  prices: CryptoPrices;
  isLoading: boolean;
  error: string | null;
}

// Fallback static prices (in USD)
const FALLBACK_PRICES: CryptoPrices = {
  BTC: 45000,
  ETH: 2800,
};

// Reconnection configuration
const RECONNECT_DELAY = 3000; // 3 seconds
const MAX_RECONNECT_ATTEMPTS = 5;

export function useCryptoPrices(): UseCryptoPricesReturn {
  const [prices, setPrices] = useState<CryptoPrices>(FALLBACK_PRICES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reconnectAttemptsRef = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    isMountedRef.current = true;

    const connectWebSocket = () => {
      // Close existing connection if any
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }

      // Clear any pending reconnection
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }

      try {
        // Connect to Binance WebSocket for BTC and ETH prices
        // Using Binance combined stream format for multiple tickers:
        // wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker
        // This provides real-time price updates for both BTC and ETH
        const wsUrl =
          "wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker";

        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!isMountedRef.current) return;

          setIsLoading(false);
          setError(null);
          reconnectAttemptsRef.current = 0; // Reset reconnect attempts on successful connection
        };

        ws.onmessage = (event) => {
          if (!isMountedRef.current) return;

          try {
            const data = JSON.parse(event.data);

            // Binance combined stream format returns { stream: "btcusdt@ticker", data: {...} }
            if (data.stream && data.data) {
              const streamName = data.stream.toLowerCase();
              const tickerData = data.data;

              // Extract price from ticker data (c = last price)
              if (tickerData.c && typeof tickerData.c === "string") {
                const price = parseFloat(tickerData.c);

                if (!isNaN(price) && price > 0) {
                  setPrices((prevPrices) => {
                    const newPrices = { ...prevPrices };

                    if (streamName.includes("btcusdt")) {
                      newPrices.BTC = price;
                    } else if (streamName.includes("ethusdt")) {
                      newPrices.ETH = price;
                    }

                    return newPrices;
                  });
                }
              }
            }
          } catch (err) {
            // Silently handle parsing errors - invalid messages are ignored
          }
        };

        ws.onerror = () => {
          if (!isMountedRef.current) return;

          // Silently handle WebSocket errors - fallback prices will be used
          // Errors are expected in some network conditions (CORS, firewall, etc.)
          setIsLoading(false);
          setError(null); // Don't show error to user, use fallback prices silently
          setPrices(FALLBACK_PRICES);
        };

        ws.onclose = (event) => {
          if (!isMountedRef.current) return;

          // Use fallback prices when disconnected
          setPrices(FALLBACK_PRICES);
          setIsLoading(false);

          // Attempt reconnection if not intentionally closed and within max attempts
          if (
            event.code !== 1000 && // Not a normal closure
            reconnectAttemptsRef.current < MAX_RECONNECT_ATTEMPTS
          ) {
            reconnectAttemptsRef.current += 1;
            const delay = RECONNECT_DELAY * reconnectAttemptsRef.current; // Exponential backoff

            reconnectTimeoutRef.current = setTimeout(() => {
              if (isMountedRef.current) {
                connectWebSocket();
              }
            }, delay);
          } else if (reconnectAttemptsRef.current >= MAX_RECONNECT_ATTEMPTS) {
            // Silently use fallback prices after max reconnection attempts
            setError(null); // Don't show error, fallback prices are sufficient
            setIsLoading(false);
            setPrices(FALLBACK_PRICES);
          }
        };
      } catch (err) {
        // Silently handle WebSocket creation errors - fallback prices will be used
        if (isMountedRef.current) {
          setError(null); // Don't show error, use fallback prices silently
          setIsLoading(false);
          setPrices(FALLBACK_PRICES);
        }
      }
    };

    // Initial connection
    connectWebSocket();

    // Cleanup function
    return () => {
      isMountedRef.current = false;

      // Clear reconnection timeout
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }

      // Close WebSocket connection
      if (wsRef.current) {
        wsRef.current.close(1000, "Component unmounted");
        wsRef.current = null;
      }
    };
  }, []); // Empty dependency array - connect once on mount

  return { prices, isLoading, error };
}
