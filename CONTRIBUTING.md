# Contributing to Lumina Yield 

Welcome! Thank you for your interest in building core DeFi infrastructure for the Stellar network. Whether you are a Rust wizard, a React frontend specialist, or a technical writer, your contributions are highly valued.

##  How to Contribute

1.  **Find an Issue:** Browse our GitHub issues. Look for tags like `good first issue`, `rust`, `frontend`, or `help wanted`.
2.  **Fork and Branch:** Fork the repository and create a feature branch (`git checkout -b feat/your-feature-name`).
3.  **Code & Test:** Implement your changes. Ensure you run `npm run build` at the root to verify that Turborepo successfully compiles both the Rust contracts and the Next.js frontend without warnings.
4.  **Submit a PR:** Open a Pull Request against our `main` branch. Provide a clear description of what you changed and why.

##  Important Developer Notes

### Rust WebAssembly Target
If you are modifying `packages/contracts`, your local Rust compiler must have the `wasm32-unknown-unknown` target installed. If your build fails with an `E0463: can't find crate for core` error, run:
```bash
rustup target add wasm32-unknown-unknown
```
## Turborepo Workspaces
We use npm workspaces. If you need to install a specific dependency for the frontend, do NOT cd into the folder. Run it from the root like this:
```bash
npm install <package-name> --workspace=@lumina/frontend
```
## Key Areas Needing Contribution
If you aren't sure where to start, here is our immediate roadmap:
* Smart Contracts (packages/contracts): 
    * Implement standard ERC-4626 vault mathematics (shares = (depositAmount * totalShares) / totalVaultAssets).
    * Implement an admin role and an emergency pause/unpause circuit breaker to protect user funds.

* Frontend UI (packages/frontend):

    * Integrate @stellar/freighter-api to allow users to connect their wallets.
    * Query the Soroban RPC to fetch real-time user balances and dynamic APY data instead of using the static scaffold mockups.

We look forward to reviewing your pull requests!