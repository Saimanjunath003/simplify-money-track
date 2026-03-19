# 💎 MetalPricesApp

A React Native app that displays live prices of precious metals — Gold, Silver, Platinum, and Palladium — built as a Frontend Intern assignment for Simplify Money.

---

## 📱 Screenshots

| Home Screen | Details Screen |
|---|---|
| Cards for each metal with individual loaders | Full price breakdown with animated entry |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (iOS/Android) **or** an emulator

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/MetalPricesApp.git
cd MetalPricesApp

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# 4. Scan the QR code with Expo Go (or press 'a' for Android / 'i' for iOS)
```

---

## 🧱 Project Structure

```
MetalPricesApp/
├── App.js                    # Root navigator (Stack: Home → Details)
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js     # Landing screen with metal tiles
│   │   └── DetailsScreen.js  # Detailed price view per metal
│   ├── components/
│   │   └── MetalCard.js      # Reusable tile component (loading/error/data states)
│   └── services/
│       └── api.js            # Mock API with per-metal independent fetch simulation
└── package.json
```

---

## ✨ Features

- **Independent loaders** — each metal fetches separately with its own loading indicator
- **Error handling** — simulates ~10% failure rate; shows error message per card
- **Pull-to-refresh** — swipe down to reload all prices
- **Animated transitions** — fade + slide on card load, spring scale on press
- **Details screen** — current price, prev open/close, 24h high/low, timestamp
- **Dark theme** — deep navy palette with per-metal accent colours

---

## 🔌 Using a Real API

To replace mock data with live prices from [goldapi.io](https://www.goldapi.io/):

1. Sign up and get a free API key
2. Open `src/services/api.js`
3. Replace the `fetchMetal()` function body with:

```js
const res = await fetch(`https://www.goldapi.io/api/${symbol}/INR`, {
  headers: { "x-access-token": "YOUR_API_KEY" }
});
if (!res.ok) throw new Error("API error");
const json = await res.json();
return {
  ...BASE_DATA[symbol],
  price: json.price,
  prev_open: json.open_price,
  prev_close: json.prev_close_price,
  timestamp: new Date(),
};
```

---

## 🎯 Assignment Checklist

- ✅ React Native app with Expo
- ✅ React Navigation (native stack)
- ✅ Home screen with metal tiles (Gold, Silver, Platinum, Palladium)
- ✅ Independent loaders per metal
- ✅ Navigation to Details screen on tile press
- ✅ Details screen with price, prev open/close, date, time
- ✅ Loading states per metal
- ✅ Error handling per metal
- ✅ Pull-to-refresh bonus feature
- ✅ Clean code structure (screens / components / services)
- ✅ README with setup instructions

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| React Native + Expo | App framework |
| React Navigation | Screen navigation |
| React Hooks (useState, useEffect, useCallback, useRef) | State & side effects |
| Animated API | UI animations |

---

*Built for the Simplify Money Frontend Intern Assignment.*
