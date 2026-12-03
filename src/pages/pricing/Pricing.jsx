import { Link } from "react-router-dom";
import "../info-pages.css";

const PLANS = [
  {
    name: "Explorer",
    price: "$0",
    period: "/ forever",
    featured: false,
    perks: [
      "Top 100 live cryptocurrency prices",
      "USD, EUR, and INR conversion",
      "Interactive 24H to 1Y price charts",
      "Browser-saved profile preferences",
    ],
  },
  {
    name: "Pro Analyst",
    price: "$12",
    period: "/ month",
    featured: true,
    perks: [
      "Everything in Explorer",
      "Higher CoinGecko Demo API rate limits",
      "Extended coin metrics & ATH tracking",
      "Priority client-side caching",
    ],
  },
  {
    name: "Team Desk",
    price: "$39",
    period: "/ month",
    featured: false,
    perks: [
      "Everything in Pro Analyst",
      "Shared market workspace presets",
      "Custom currency & timeframe defaults",
      "Dedicated support",
    ],
  },
];

const Pricing = () => {
  return (
    <div className="info-page">
      <div className="info-page-header">
        <h1>Simple, Transparent Plans</h1>
        <p>
          Start exploring live crypto markets for free—no credit card or
          backend account required.
        </p>
      </div>

      <div className="info-grid">
        {PLANS.map((plan) => (
          <article
            className={`info-card ${plan.featured ? "featured" : ""}`}
            key={plan.name}
          >
            <h2>{plan.name}</h2>
            <p className="price-tag">
              {plan.price} <span>{plan.period}</span>
            </p>
            <ul className="pricing-list">
              {plan.perks.map((perk) => (
                <li key={perk}>✓ {perk}</li>
              ))}
            </ul>
            <Link to="/" className="info-cta">
              Start Tracking
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
