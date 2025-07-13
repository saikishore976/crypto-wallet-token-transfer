# Crypto Wallet with Token Transfer

## Description
A full-stack DApp to send ETH and ERC-20 tokens using MetaMask and Ethers.js.

## Features
- Deploys ERC-20 token
- Sends ETH and tokens to another address
- MetaMask wallet connection
- Uses Rinkeby testnet (or Sepolia)

## How to Run

### Backend
1. Install dependencies:
   ```
   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox @openzeppelin/contracts
   ```
2. Compile and deploy:
   ```
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network rinkeby
   ```

### Frontend
1. Navigate to frontend:
   ```
   cd frontend
   npm install ethers
   npm start
   ```

Make sure to replace `YOUR_INFURA_PROJECT_ID` and `YOUR_PRIVATE_KEY` in `hardhat.config.js`.
