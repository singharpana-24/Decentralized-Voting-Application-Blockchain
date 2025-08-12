# 🗳️ Decentralized Voting Application (Hardhat + Solidity + React)

A **decentralized voting dApp** that demonstrates a full-stack blockchain voting workflow — smart contracts written in **Solidity**, tested and deployed with **Hardhat**, and a web frontend (JavaScript / React) to interact with the contract.  
This project is a learning/demo implementation of a trustless voting system where votes are recorded on-chain and results are read from the blockchain.


## ✨ Features
- 🧾 **Smart Contract** for voting (create proposals, vote, count).  
- 🧪 **Automated Tests** for the Solidity contracts (Hardhat test suite).  
- 🚀 **Local deployment** with Hardhat (run a local node, deploy contract scripts).  
- 🌐 **React-based frontend** to connect to the contract (MetaMask / injected provider).  
- 🔍 Example scripts under `/scripts` for deploying and interacting with contracts.


## 🛠 Tech Stack
- **Solidity** — Smart contract language.  
- **Hardhat** — Development environment, testing, deployment.  
- **JavaScript / React** — Frontend UI and interaction with the smart contract.  
- **ethers.js** — For blockchain interactions in the frontend and scripts.  
- **Node.js & npm** — Package management and scripts.  
*(See `hardhat.config.js`, `package.json` and repo folders for details.)*


## ✅ Prerequisites
- Node.js (recommended ≥ 16.x) and npm installed.  
- MetaMask browser extension (for interacting with the frontend).  
- Basic familiarity with opening multiple terminal windows/tabs.


## ⚡ Quick Start (Local - recommended for development)
```bash
1️⃣ Install dependencies & start Hardhat node
npm install
npx hardhat node
2️⃣ Deploy contracts
npx hardhat run --network localhost scripts/deploy.js
3️⃣ Start frontend & open in browser
npm start
```


## 🧩 Running Tests
```bash
npx hardhat test
```






