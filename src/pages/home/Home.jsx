import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCoinContext } from "../../components/context/coinContext";
import { formatCurrency, formatPercentage } from "../../utils/formatters";
import "./home.css";

const PAGE_STEP = 10;

const Home = () => {
  const { allcoin, currency, loading, error, retryFetch } = useCoinContext();
  const [input, setInput] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);
  const datalistId = useId();

  const filteredCoins = useMemo(() => {
    const query = input.trim().toLowerCase();
    if (!query) {
      return allcoin;
    }
    return allcoin.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.symbol?.toLowerCase().includes(query)
    );
  }, [allcoin, input]);

  const displayedCoins = useMemo(
    () => filteredCoins.slice(0, visibleCount),
    [filteredCoins, visibleCount]
  );

  const handleInputChange = (event) => {
    setInput(event.target.value);
    setVisibleCount(PAGE_STEP);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
  };

  const handleClear = () => {
    setInput("");
    setVisibleCount(PAGE_STEP);
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>
          Largest
          <br /> Crypto Market Place
        </h1>
        <p>
          Welcome to the world&apos;s cryptocurrency marketplace. Track live prices,
          market caps, and historical trends in real time.
        </p>

        <form onSubmit={handleSearchSubmit} role="search" aria-label="Search cryptocurrencies">
          <input
            type="text"
            onChange={handleInputChange}
            value={input}
            placeholder="Search crypto by name or symbol (e.g. BTC)..."
            aria-label="Search cryptocurrencies"
            list={datalistId}
          />
          {input && (
            <button
              type="button"
              className="clear-btn"
              onClick={handleClear}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          <datalist id={datalistId}>
            {allcoin.map((item) => (
              <option value={item.name} key={item.id}>
                {item.symbol?.toUpperCase()}
              </option>
            ))}
          </datalist>
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="crypto-table-section" aria-label="Cryptocurrency market list">
        {error && (
          <div className="status-banner error-banner" role="alert">
            <p>{error}</p>
            <button type="button" onClick={retryFetch}>
              Retry
            </button>
          </div>
        )}

        <div className="crypto-table">
          <div className="table-layout table-header">
            <p>#</p>
            <p>Coins</p>
            <p>Price</p>
            <p className="change-col">24H Change</p>
            <p className="market-cap">Market Cap</p>
          </div>

          {loading && allcoin.length === 0 ? (
            <div className="table-status">Loading live market prices...</div>
          ) : displayedCoins.length === 0 ? (
            <div className="table-status">
              <p>No cryptocurrencies matched &ldquo;{input}&rdquo;.</p>
              {input && (
                <button type="button" className="reset-search-btn" onClick={handleClear}>
                  Show all coins
                </button>
              )}
            </div>
          ) : (
            displayedCoins.map((item) => {
              const change = item.price_change_percentage_24h;
              const changeClass =
                typeof change !== "number"
                  ? "neutral"
                  : change < 0
                    ? "red"
                    : "green";

              return (
                <Link
                  to={`/coin/${item.id}`}
                  className="table-layout table-row"
                  key={item.id}
                >
                  <p>{item.market_cap_rank ?? "—"}</p>
                  <div className="coin-cell">
                    <img src={item.image} alt={`${item.name} logo`} />
                    <p>
                      {item.name} - {item.symbol?.toUpperCase()}
                    </p>
                  </div>
                  <p>{formatCurrency(item.current_price, currency)}</p>
                  <p className={`change-col ${changeClass}`}>
                    {formatPercentage(change)}
                  </p>
                  <p className="market-cap">
                    {formatCurrency(item.market_cap, currency)}
                  </p>
                </Link>
              );
            })
          )}
        </div>

        {!loading && filteredCoins.length > PAGE_STEP && (
          <div className="table-pagination">
            {visibleCount < filteredCoins.length ? (
              <button
                type="button"
                className="load-more-btn"
                onClick={() =>
                  setVisibleCount((prev) => Math.min(prev + 15, filteredCoins.length))
                }
              >
                Show more ({displayedCoins.length} of {filteredCoins.length})
              </button>
            ) : (
              <button
                type="button"
                className="load-more-btn"
                onClick={() => setVisibleCount(PAGE_STEP)}
              >
                Show top 10
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
