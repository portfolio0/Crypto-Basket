import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCoinContext } from "../../components/context/coinContext";
import Linechart from "../../components/linechart/Linechart";
import {
  fetchCoinDetails,
  fetchCoinMarketChart,
} from "../../services/coingecko";
import {
  formatCurrency,
  formatPercentage,
  formatSupply,
} from "../../utils/formatters";
import "./coin.css";

const TIMEFRAMES = [
  { label: "24H", days: 1 },
  { label: "7D", days: 7 },
  { label: "10D", days: 10 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
  { label: "1Y", days: 365 },
];

const Coin = () => {
  const { coinid } = useParams();
  const { currency } = useCoinContext();

  const [days, setDays] = useState(10);
  const [coindata, setCoindata] = useState(null);
  const [historicaldata, setHistoricaldata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCoinPage() {
      setLoading(true);
      setError("");
      try {
        const [details, chart] = await Promise.all([
          fetchCoinDetails(coinid, { signal: controller.signal }),
          fetchCoinMarketChart(coinid, currency.name, days, {
            signal: controller.signal,
          }),
        ]);
        setCoindata(details);
        setHistoricaldata(chart);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load coin information.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCoinPage();
    return () => controller.abort();
  }, [coinid, currency.name, days, reloadToken]);

  if (loading && !coindata) {
    return (
      <div className="spinner" role="status" aria-label="Loading coin details">
        <div className="spin" />
      </div>
    );
  }

  if (error && !coindata) {
    return (
      <div className="coin-error-state" role="alert">
        <h2>Could not load coin data</h2>
        <p>{error}</p>
        <div className="coin-error-actions">
          <button type="button" onClick={retry}>
            Try Again
          </button>
          <Link to="/" className="back-home-link">
            Back to Market
          </Link>
        </div>
      </div>
    );
  }

  if (!coindata) {
    return null;
  }

  const market = coindata.market_data;
  const currencyCode = currency.name;
  const priceChange24h = market?.price_change_percentage_24h;

  return (
    <div className="coin">
      <div className="coin-breadcrumb">
        <Link to="/">← Back to Market</Link>
      </div>

      <div className="coin-name">
        {coindata.image?.large && (
          <img src={coindata.image.large} alt={`${coindata.name} logo`} />
        )}
        <h1>
          {coindata.name} ({coindata.symbol?.toUpperCase()})
        </h1>
        {typeof priceChange24h === "number" && (
          <span className={`coin-change-badge ${priceChange24h < 0 ? "neg" : "pos"}`}>
            {formatPercentage(priceChange24h)} (24h)
          </span>
        )}
      </div>

      <div className="chart-controls" role="group" aria-label="Chart timeframe">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.days}
            type="button"
            className={days === tf.days ? "active" : ""}
            onClick={() => setDays(tf.days)}
          >
            {tf.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="coin-inline-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      <div className="coin-chart">
        {loading || !historicaldata ? (
          <div className="chart-loading">Updating chart...</div>
        ) : (
          <Linechart
            historicaldata={historicaldata}
            currency={currency}
            days={days}
          />
        )}
      </div>

      <div className="coin-info">
        <ul>
          <li>Crypto Market Rank</li>
          <li>#{coindata.market_cap_rank ?? "N/A"}</li>
        </ul>
        <ul>
          <li>Current Price</li>
          <li>{formatCurrency(market?.current_price?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>Market Cap</li>
          <li>{formatCurrency(market?.market_cap?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>24 Hour Trading Volume</li>
          <li>{formatCurrency(market?.total_volume?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>24 Hour High</li>
          <li>{formatCurrency(market?.high_24h?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>24 Hour Low</li>
          <li>{formatCurrency(market?.low_24h?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>All-Time High (ATH)</li>
          <li>{formatCurrency(market?.ath?.[currencyCode], currency)}</li>
        </ul>
        <ul>
          <li>Circulating Supply</li>
          <li>{formatSupply(market?.circulating_supply, coindata.symbol)}</li>
        </ul>
      </div>
    </div>
  );
};

export default Coin;
