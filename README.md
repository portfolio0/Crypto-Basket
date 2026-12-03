# Crypto-Basket

A frontend-only cryptocurrency market tracker built with React, Vite, React Router, and Google Charts, powered directly by the CoinGecko v3 API.

## Features

- **Live Market Rankings:** Top 100 cryptocurrencies ranked by market cap with pagination (`Show more` / `Show top 10`).
- **Instant Search:** Filter live by coin name or ticker symbol (e.g., `BTC`, `ETH`) with autocomplete suggestions.
- **Multi-Currency Conversion:** Switch between `USD ($)`, `EUR (€)`, and `INR (₹)` across all prices, metrics, and charts.
- **Coin Detail & Charts:** Interactive historical price charts (`24H`, `7D`, `10D`, `30D`, `90D`, `1Y`) plus rank, market cap, 24h volume, 24h high/low, all-time high, and circulating supply.
- **Client-Side Profile Modal:** Save local display preferences in browser `localStorage` with zero backend dependencies.

## Getting Started

```bash
npm install
npm run dev
```

### Optional API Key

CoinGecko public `/api/v3` endpoints work without authentication at standard rate limits. To use a CoinGecko Demo API key:

1. Copy `.env.example` to `.env.local`
2. Set `VITE_COINGECKO_API_KEY=your_demo_key_here`

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle to `dist/`
- `npm run lint` — Run ESLint across the project
- `npm run preview` — Preview the production build locally
