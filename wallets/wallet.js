
const walletsData = {
  ethereum: {
    title: "Ethereum Wallet",
    h1: "Ethereum (eth)",
    h2: "0x45c645e319aA77bdE59f4FAAB88dAA25a8CCb04b",
    image: "qr_codes/ethereum.jpeg"
  },
  solana: {
    title: "Solana Wallet",
    h1: "Solana (sol)",
    h2: "DNH9j3EuKrSz3hmBhr4oMCRrBeQyCG5qbgiFE3V52FEQ",
    image: "qr_codes/solana.jpeg"
  },
  bitcoin: {
    title: "Bitcoin Wallet",
    h1: "Bitcoin (btc)",
    h2: "bc1qqtlqgvy3ynudfucaujfrh4yf7nk7m6z2x9ulaj",
    image: "qr_codes/bitcoin.jpeg"
  },
  dogecoin: {
    title: "Dogecoin Wallet",
    h1: "Dogecoin (doge)",
    h2: "DEpx1RWWX4tBzKZbBwYCJz6K5YrTCq6Gxw",
    image: "qr_codes/dogecoin.jpeg"
  }
};

const coin = new URLSearchParams(window.location.search).get("coin");
const data = walletsData[coin];

if (data) {
  document.title = data.title;
  document.getElementById("coin-header").textContent = data.h1;
  document.getElementById("code-number").textContent = data.h2;
  document.getElementById("coin-code").src = data.image;
}
