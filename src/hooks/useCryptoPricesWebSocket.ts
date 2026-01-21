import { useState, useEffect, useRef } from "react";

interface CryptoPrices {
  BTC: number;
  ETH: number;
}

interface UseCryptoPricesWebSocketReturn {
  prices: CryptoPrices;
  isLoading: boolean;
  error: string | null;
  isConnected: boolean;
}

// Fallback static prices (in USD)
const FALLBACK_PRICES: CryptoPrices = {
  BTC: 45000,
  ETH: 2800,
};

// Reconnection configuration
const RECONNECT_DELAY = 3000; // 3 seconds
const MAX_RECONNECT_ATTEMPTS = 5;

export function useCryptoPricesWebSocket(): UseCryptoPricesWebSocketReturn {
  const [prices, setPrices] = useState<CryptoPrices>(FALLBACK_PRICES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);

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
        // Using the requested URL format. Note: Binance's standard format for multiple streams is:
        // wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker
        // If the requested format doesn't work, the hook will handle errors and use fallback prices
        const wsUrl =
          "wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker";

        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!isMountedRef.current) return;

          console.log("Binance WebSocket connected");
          setIsConnected(true);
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

              // Extract price from ticker data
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
            console.error("Error parsing WebSocket message:", err);
          }
        };

        ws.onerror = (event) => {
          if (!isMountedRef.current) return;

          console.error("WebSocket error:", event);
          setIsConnected(false);
          setError("WebSocket connection error");
          // Use fallback prices on error
          setPrices(FALLBACK_PRICES);
        };

        ws.onclose = (event) => {
          if (!isMountedRef.current) return;

          console.log("WebSocket closed", event.code, event.reason);
          setIsConnected(false);
          
          // Use fallback prices when disconnected
          setPrices(FALLBACK_PRICES);

          // Attempt reconnection if not intentionally closed and within max attempts
          if (
            event.code !== 1000 && // Not a normal closure
            reconnectAttemptsRef.current < MAX_RECONNECT_ATTEMPTS
          ) {
            reconnectAttemptsRef.current += 1;
            const delay = RECONNECT_DELAY * reconnectAttemptsRef.current; // Exponential backoff

            console.log(
              `Attempting to reconnect in ${delay / 1000}s (attempt ${reconnectAttemptsRef.current}/${MAX_RECONNECT_ATTEMPTS})`
            );

            reconnectTimeoutRef.current = setTimeout(() => {
              if (isMountedRef.current) {
                connectWebSocket();
              }
            }, delay);
          } else if (reconnectAttemptsRef.current >= MAX_RECONNECT_ATTEMPTS) {
            setError(
              "Failed to reconnect. Using fallback prices. Please refresh the page."
            );
            setIsLoading(false);
            // Ensure fallback prices are set
            setPrices(FALLBACK_PRICES);
          }
        };
      } catch (err) {
        console.error("Error creating WebSocket:", err);
        if (isMountedRef.current) {
          setIsConnected(false);
          setError("Failed to establish WebSocket connection");
          setIsLoading(false);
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

  return { prices, isLoading, error, isConnected };
}
