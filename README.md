# Lumina Yield | Soroban Vault Protocol 

> An open-source, auto-compounding yield vault protocol for the Stellar/Soroban ecosystem, inspired by the ERC-4626 standard.

[![Built with Soroban](https://img.shields.io/badge/Built_with-Soroban-emerald.svg)](https://soroban.stellar.org/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-ef4444.svg)](https://turbo.build/)

## Vision
For a DeFi ecosystem to thrive and accumulate Total Value Locked (TVL), it requires foundational "money legos." The **Lumina Yield Vault Protocol** provides the Soroban network with a standard for auto-compounding liquidity. 

Instead of users manually harvesting and reinvesting their DEX LP rewards or lending yields, Lumina Vaults abstract the complexity. Users deposit a base asset (e.g., USDC), receive a yield-bearing Vault Share token in return, and the smart contract handles the auto-compounding logic in the background.

This project is currently in its **"V1 Minimum Viable Scaffold"** stage, explicitly architected for community contributions and open-source development via the Stellar ecosystem funding waves.

## Architecture
This project is structured as a highly optimized monorepo using [Turborepo](https://turbo.build/), ensuring strict boundary separation and blazing-fast local caching.

* `packages/contracts` (Rust): The Soroban smart contracts. This is the core vault logic, handling deposits, withdrawals, and share-price math.
* `packages/frontend` (Next.js 14 / Tailwind CSS): The user-facing decentralized application (dApp). It provides a sleek, dark-mode dashboard for users to track APY and manage their deposits.

## Quick Start

### Prerequisites
* Node.js (v20+)
* Rust (v1.85+)
* Soroban CLI
* **Crucial:** The WebAssembly Rust target:
    ```bash
    rustup target add wasm32-unknown-unknown
    ```

### Local Development
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Lumina-Yield/soroban-vault-protocol.git](https://github.com/Lumina-Yield/soroban-vault-protocol.git)
   cd soroban-vault-protocol
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development environment:**
   ```bash
   npm run dev
   ```
   This command leverages Turborepo to concurrently watch and build your Rust smart contracts while serving the Next.js frontend at http://localhost:3000.

### Building for Production
To test strict compilation across the entire workspace:
```bash
   npm run build
   ```
## Contributing
Lumina Yield is built by and for the Stellar developer community. We are actively looking for contributors to help us implement standard ERC-4626 math, integrate Freighter wallets, and build out our testing suites!

Please read our CONTRIBUTING.md for guidelines and a list of "Good First Issues."

## License
MIT License