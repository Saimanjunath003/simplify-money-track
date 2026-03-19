// Mock API Service – simulates independent per-metal fetches with realistic delays
// Replace fetchMetal() with real API calls (e.g. goldapi.io) when ready

const BASE_DATA = {
  XAU: {
    name: "Gold",
    symbol: "XAU",
    unit: "24K / troy oz",
    color: "#F59E0B",
    icon: "✦",
    price: 298450,
    prev_open: 296800,
    prev_close: 297900,
    high_24h: 299100,
    low_24h: 295600,
    change_pct: 0.52,
  },
  XAG: {
    name: "Silver",
    symbol: "XAG",
    unit: "999 / troy oz",
    color: "#94A3B8",
    icon: "◈",
    price: 3412,
    prev_open: 3380,
    prev_close: 3395,
    high_24h: 3445,
    low_24h: 3360,
    change_pct: 0.79,
  },
  XPT: {
    name: "Platinum",
    symbol: "XPT",
    unit: "Pt 950 / troy oz",
    color: "#7DD3FC",
    icon: "⬡",
    price: 82600,
    prev_open: 83200,
    prev_close: 83000,
    high_24h: 83500,
    low_24h: 82100,
    change_pct: -0.48,
  },
  XPD: {
    name: "Palladium",
    symbol: "XPD",
    unit: "Pd 999 / troy oz",
    color: "#A78BFA",
    icon: "◉",
    price: 94200,
    prev_open: 93500,
    prev_close: 93800,
    high_24h: 95000,
    low_24h: 93100,
    change_pct: 0.43,
  },
};

// Simulates a realistic network delay per metal
function randomDelay(min = 600, max = 1800) {
  return new Promise((resolve) =>
    setTimeout(resolve, Math.floor(Math.random() * (max - min) + min))
  );
}

// Simulates occasional API errors (10% chance)
function maybeThrow() {
  if (Math.random() < 0.1) {
    throw new Error("Network request failed. Please try again.");
  }
}

export async function fetchMetal(symbol) {
  await randomDelay();
  maybeThrow();

  const base = BASE_DATA[symbol];
  if (!base) throw new Error(`Unknown metal symbol: ${symbol}`);

  // Add small random fluctuation to simulate live prices
  const fluctuation = (Math.random() - 0.5) * 0.004;
  const price = Math.round(base.price * (1 + fluctuation));

  return {
    ...base,
    price,
    timestamp: new Date(),
  };
}

export const METAL_SYMBOLS = Object.keys(BASE_DATA);
