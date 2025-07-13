import React, { useState } from 'react';
import { ethers } from 'ethers';
import './App.css';

const tokenABI = [
  "function transfer(address to, uint amount) returns (bool)",
  "function balanceOf(address account) view returns (uint256)",
];

function App() {
  const [account, setAccount] = useState(null);
  const [ethAmount, setEthAmount] = useState('');
  const [tokenAmount, setTokenAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [tokenAddress, setTokenAddress] = useState('');
  const [status, setStatus] = useState('');

  const connectWallet = async () => {
    if (!window.ethereum) return alert("MetaMask not found");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    setAccount(address);
  };

  const sendEth = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const tx = await signer.sendTransaction({
      to: recipient,
      value: ethers.parseEther(ethAmount),
    });
    setStatus("ETH Transaction sent: " + tx.hash);
  };

  const sendToken = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const token = new ethers.Contract(tokenAddress, tokenABI, signer);
    const tx = await token.transfer(recipient, ethers.parseUnits(tokenAmount, 18));
    setStatus("Token sent: " + tx.hash);
  };

  return (
    <div className="App">
      <h2>Crypto Wallet DApp</h2>
      <button onClick={connectWallet}>Connect Wallet</button>
      <p>Connected Account: {account}</p>

      <h3>Send ETH</h3>
      <input type="text" placeholder="Recipient Address" onChange={(e) => setRecipient(e.target.value)} />
      <input type="text" placeholder="ETH Amount" onChange={(e) => setEthAmount(e.target.value)} />
      <button onClick={sendEth}>Send ETH</button>

      <h3>Send ERC-20 Token</h3>
      <input type="text" placeholder="Token Address" onChange={(e) => setTokenAddress(e.target.value)} />
      <input type="text" placeholder="Token Amount" onChange={(e) => setTokenAmount(e.target.value)} />
      <button onClick={sendToken}>Send Token</button>

      <p>Status: {status}</p>
    </div>
  );
}

export default App;
