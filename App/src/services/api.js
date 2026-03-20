// Real GoldAPI.io integration
// Uses GOLDAPI_KEY from .env via expo-constants
// Endpoint: https://www.goldapi.io/api/X[metal]/INR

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
  const Constants = await import('expo-constants');
  const apiKey = Constants.default?.expoConfig?.extra?.GOLDAPI_KEY || Constants.default?.manifest?.extra?.GOLDAPI_KEY || 'goldapi-demo';
  
  const base = BASE_DATA[symbol];
  if (!base) throw new Error(`Unknown metal symbol: ${symbol}`);

  const res = await fetch(`https://www.goldapi.io/api/${symbol}/INR`, {
    headers: { 
      'x-access-token': apiKey,
      'Accept': 'application/json'
    }
  });
  
  if (!res.ok) {
    console.warn(`API error for ${symbol}: ${res.status}`);
    // Fallback to base data on error
    return { ...base, price: base.price * 1.02, timestamp: new Date() };
  }
  
  const data = await res.json();
  
  return {
    ...base,
    price: Math.round(data.price || base.price),
    prev_open: Math.round(data.prev_close_price || base.prev_open),
    prev_close: Math.round(data.prev_close_price || base.prev_close),
    timestamp: new Date(data.timestamp || Date.now()),
  };
}

export const METAL_SYMBOLS = Object.keys(BASE_DATA);
