const CURRENCY_LOCALE_MAP = {
  usd: "en-US",
  eur: "de-DE",
  inr: "en-IN",
};

export function formatCurrency(value, currency = { name: "usd", symbol: "$" }, compact = false) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "N/A";
  }

  const code = (currency?.name || "usd").toUpperCase();
  const locale = CURRENCY_LOCALE_MAP[currency?.name] || "en-US";

  if (compact) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(value);
  }

  const abs = Math.abs(value);
  let maxDecimals = 2;
  if (abs > 0 && abs < 0.01) {
    maxDecimals = 6;
  } else if (abs > 0 && abs < 1) {
    maxDecimals = 4;
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

export function formatPercentage(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "N/A";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatSupply(value, symbol = "") {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "N/A";
  }
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
  return symbol ? `${formatted} ${symbol.toUpperCase()}` : formatted;
}
