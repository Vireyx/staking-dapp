"use client";

import { useState } from "react";
import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

const CONTRACT_ADDRESS = "0x05E537eCb72e36Ec14614206469c64138E47b002";
const TOKEN_ADDRESS = "0x692e6CdA2BBD1DCFDd5C3676b6eE00c37954976a";

export default function Home() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");

  async function connect() {
    if (!window.ethereum) {
      alert("Установи MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  async function approve() {
    const provider = new ethers.BrowserProvider(window.ethereum!);
    const signer = await provider.getSigner();

    const token = new ethers.Contract(
      TOKEN_ADDRESS,
      ["function approve(address spender, uint256 amount) public returns (bool)"],
      signer
    );

    const tx = await token.approve(
      CONTRACT_ADDRESS,
      ethers.parseUnits(amount, 18)
    );

    await tx.wait();
    alert("Approved!");
  }

  async function stake() {
    const provider = new ethers.BrowserProvider(window.ethereum!);
    const signer = await provider.getSigner();

    const staking = new ethers.Contract(
      CONTRACT_ADDRESS,
      ["function stake(uint256 amount) public"],
      signer
    );

    const tx = await staking.stake(
      ethers.parseUnits(amount, 18)
    );

    await tx.wait();
    alert("Staked!");
  }

  async function unstake() {
    const provider = new ethers.BrowserProvider(window.ethereum!);
    const signer = await provider.getSigner();

    const staking = new ethers.Contract(
      CONTRACT_ADDRESS,
      ["function unstake() public"],
      signer
    );

    const tx = await staking.unstake();

    await tx.wait();
    alert("Unstaked!");
  }

  return (
    <main style={{ padding: 40, fontFamily: "Arial" }}>
  <h1>🔥 Staking DApp</h1>

  <p>
    Wallet: {account || "Not connected"}
  </p>

  <button onClick={connect}>
    Connect Wallet
  </button>

  <br /><br />

  <input
    placeholder="Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    style={{ padding: 8, width: 220 }}
  />

  <br /><br />

  <div style={{ display: "flex", gap: 8 }}>
    <button onClick={approve}>Approve</button>
    <button onClick={stake}>Stake</button>
    <button onClick={unstake}>Unstake</button>
  </div>
</main>
  );
}