const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3";

function getHeaders() {
  const headers = {
    accept: "application/json",
  };
  const apiKey = import.meta.env.VITE_COINGECKO_API_KEY?.trim();
  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }
  return headers;
}

async function fetchJson(url, { signal } = {}) {
  const response = await fetch(url, {
    method: "GET",
    headers: getHeaders(),
    signal,
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("CoinGecko rate limit reached. Please try again in a moment.");
    }
    if (response.status === 404) {
      throw new Error("Requested cryptocurrency data was not found.");
    }
    throw new Error(`Unable to fetch market data (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function fetchMarketCoins(currencyCode, { signal } = {}) {
  const params = new URLSearchParams({
    vs_currency: currencyCode,
    order: "market_cap_desc",
    per_page: "100",
    page: "1",
    sparkline: "false",
  });
  const data = await fetchJson(`${COINGECKO_BASE_URL}/coins/markets?${params}`, {
    signal,
  });
  if (!Array.isArray(data)) {
    throw new Error("Unexpected market data format received.");
  }
  return data;
}

export async function fetchCoinDetails(coinId, { signal } = {}) {
  const data = await fetchJson(
    `${COINGECKO_BASE_URL}/coins/${encodeURIComponent(coinId)}`,
    { signal }
  );
  if (!data || data.error || !data.market_data) {
    throw new Error(data?.error || "Coin details are unavailable.");
  }
  return data;
}

export async function fetchCoinMarketChart(
  coinId,
  currencyCode,
  days = 10,
  { signal } = {}
) {
  const params = new URLSearchParams({
    vs_currency: currencyCode,
    days: String(days),
  });
  const data = await fetchJson(
    `${COINGECKO_BASE_URL}/coins/${encodeURIComponent(coinId)}/market_chart?${params}`,
    { signal }
  );
  if (!data || !Array.isArray(data.prices)) {
    throw new Error("Historical chart data is unavailable.");
  }
  return data;
}
