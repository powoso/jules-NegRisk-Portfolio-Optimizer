# NegRisk Portfolio Optimizer

A modern, fast Node.js Express application that identifies risk-free arbitrage opportunities in prediction markets that use negative risk (e.g., Polymarket).

Given a list of 'No' prices for a multi-outcome market (e.g., "Who will win the Oscar for Best Picture?"), this tool calculates the "Synthetic Yes" prices and checks if the market is mispriced. If `Sum('No' prices) > n - 1`, the calculator outputs the exact amount of USDC to deploy to each position to guarantee a risk-free profit regardless of who wins, completely accounting for standard 2% platform fees.

## Features
- **Arbitrage Detection:** Mathematically verifies if a mispricing exists.
- **Dynamic Deployment:** Input your desired total investment (USDC) and receive an exact deployment strategy.
- **Modern UI:** A beautiful, responsive frontend built with Tailwind CSS.
- **Fast:** Lightweight Express backend.

---

## 🚀 How to Install and Run on macOS

Follow these simple steps to get the application running on your Mac.

### Prerequisites

You need **Node.js** installed on your Mac. If you don't have it, the easiest way is to use Homebrew:

1. Open your terminal (`Cmd + Space` -> type `Terminal`).
2. Install Homebrew (if you don't have it) by running:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Install Node.js:
   ```bash
   brew install node
   ```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/powoso/jules-NegRisk-Portfolio-Optimizer.git
   cd jules-NegRisk-Portfolio-Optimizer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open the App:**
   Open your browser (Safari, Chrome, etc.) and navigate to:
   ```
   http://localhost:3000
   ```

---

## Usage
1. Enter the current 'No' prices for all the outcomes in your prediction market. Use the **Add Outcome** button if there are more than 3 choices.
2. Enter the total amount of USDC you want to invest.
3. Click **Calculate Arbitrage**.
4. The calculator will instantly tell you if an opportunity exists, your expected ROI, and exactly how many dollars to deploy to each "Buy Yes" (Sell No) position to secure the bag. 💰