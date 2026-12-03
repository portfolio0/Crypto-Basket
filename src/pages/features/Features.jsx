import { Link } from "react-router-dom";
import "../info-pages.css";

const FEATURES = [
  {
    title: "Live Market Rankings",
    description:
      "Browse the top 100 cryptocurrencies ranked by market capitalization with real-time price and 24-hour change updates.",
  },
  {
    title: "Multi-Currency Support",
    description:
      "Switch seamlessly between USD ($), EUR (€), and INR (₹) across all tables, coin metrics, and price charts.",
  },
  {
    title: "Interactive Historical Charts",
    description:
      "Explore coin price history across 24H, 7D, 10D, 30D, 90D, and 1Y timeframes powered by Google Charts.",
  },
  {
    title: "Instant Search & Autocomplete",
    description:
      "Filter coins instantaneously by full name or ticker symbol (like BTC, ETH, or SOL) right from the market header.",
  },
];

const Features = () => {
  return (
    <div className="info-page">
      <div className="info-page-header">
        <h1>Built for Fast Crypto Discovery</h1>
        <p>
          Crypto-Basket runs purely in your browser, fetching live market data
          directly from CoinGecko with zero server lock-in.
        </p>
      </div>

      <div className="info-grid">
        {FEATURES.map((item) => (
          <article className="info-card" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "36px" }}>
        <Link to="/" className="info-cta">
          Explore Live Market
        </Link>
      </div>
    </div>
  );
};

export default Features;
