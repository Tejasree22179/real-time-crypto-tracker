const container = document.getElementById("cryptoContainer");
const searchInput = document.getElementById("searchInput");

let cryptoData = [];
let previousPrices = {};

// Fetch crypto data
async function fetchCrypto() {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false"
    );

    cryptoData = await res.json();
    displayCrypto(cryptoData);
  } catch (error) {
    container.innerHTML = "<p>Error loading data...</p>";
  }
}

// Display coins
function displayCrypto(data) {
  container.innerHTML = "";

  data.forEach(coin => {
    const prev = previousPrices[coin.id] || coin.current_price;
    const trend = coin.current_price > prev ? "📈 Up" :
                  coin.current_price < prev ? "📉 Down" :
                  "➖ Same";

    previousPrices[coin.id] = coin.current_price;

    const div = document.createElement("div");
    div.className = "crypto-card";

    div.innerHTML = `
      <img src="${coin.image}" width="40">
      <h3>${coin.name}</h3>
      <p>Price: $${coin.current_price}</p>
      <p>24h Change: ${coin.price_change_percentage_24h.toFixed(2)}%</p>
      <p>Trend: ${trend}</p>
    `;

    container.appendChild(div);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();

  const filtered = cryptoData.filter(c =>
    c.name.toLowerCase().includes(term)
  );

  displayCrypto(filtered);
});

// API polling every 30 seconds
setInterval(fetchCrypto, 30000);

// Initial load
fetchCrypto();