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
1️⃣ **Clone the repository**
```bash
git clone https://github.com/singharpana-24/Decentralized-Voting-Application-Blockchain.git
cd Decentralized-Voting-Application-Blockchain
```
2️⃣ Install dependencies
```bash
npx hardhat node
```
3️⃣ Start a local Hardhat node (in a separate terminal)
```bash
npx hardhat node
```
4️⃣ Deploy contracts to the local network (in another terminal)
```bash
npx hardhat run --network localhost scripts/deploy.js
```
5️⃣ Run the frontend
```bash
npm start
```
6️⃣ Open the app in your browser at http://localhost:3000 and connect MetaMask to the local Hardhat network.
7️⃣ Use the UI to create proposals, vote, and view results.


##🧩 Running Tests
```bash
npx hardhat test
```



