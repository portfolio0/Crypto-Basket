import { useCallback, useEffect, useState } from "react";
import { fetchMarketCoins } from "../../services/coingecko";
import { Coincontext } from "./coinContext";

const CoinContextProvider = ({ children }) => {
  const [allcoin, setAllcoin] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const retryFetch = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCoins() {
      setLoading(true);
      setError("");
      try {
        const coins = await fetchMarketCoins(currency.name, {
          signal: controller.signal,
        });
        setAllcoin(coins);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load market data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCoins();
    return () => controller.abort();
  }, [currency.name, reloadToken]);

  const contextValue = {
    allcoin,
    currency,
    setcurrency: setCurrency,
    loading,
    error,
    retryFetch,
  };

  return (
    <Coincontext.Provider value={contextValue}>{children}</Coincontext.Provider>
  );
};

export default CoinContextProvider;
