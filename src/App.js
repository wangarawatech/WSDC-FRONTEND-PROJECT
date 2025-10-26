import React, { useState } from "react";
import { ethers } from "ethers";
import abi from "./abi.json";

const contractAddress = "PASTE_YOUR_DEPLOYED_ADDRESS_HERE";

export default function App() {
  const [hash, setHash] = useState("");
  const [receiver, setReceiver] = useState("");
  const [recordId, setRecordId] = useState("");
  const [result, setResult] = useState("");

  async function connectWallet() {
    if (!window.ethereum) return alert("Please install MetaMask first!");
    await window.ethereum.request({ method: "eth_requestAccounts" });
    alert("Wallet connected ✅");
  }

  async function storeData() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);
      const tx = await contract.storeData(hash, receiver);
      await tx.wait();
      alert("Data stored successfully ✅");
    } catch (error) {
      alert("Error: " + error.message);
    }
  }

  async function grantAccess() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);
      const tx = await contract.grantAccess(recordId);
      await tx.wait();
      alert("Access granted successfully ✅");
    } catch (error) {
      alert("Error: " + error.message);
    }
  }

  async function viewData() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);
      const data = await contract.viewData(recordId);
      setResult(data);
    } catch (error) {
      alert("Error: " + error.message);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">🔐 Wangarawa Secure Data Chain (WSDC)</h1>
      <button className="bg-blue-600 px-4 py-2 rounded mb-4" onClick={connectWallet}>
        Connect Wallet
      </button>

      <div className="bg-slate-800 p-4 rounded-lg shadow-lg w-full max-w-md mb-6">
        <h2 className="font-semibold mb-2 text-lg">Store Encrypted Data</h2>
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Enter Encrypted Data Hash"
          onChange={(e) => setHash(e.target.value)}
        />
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Authorized Wallet Address"
          onChange={(e) => setReceiver(e.target.value)}
        />
        <button className="bg-green-600 px-4 py-2 rounded w-full" onClick={storeData}>
          Store Secure Data
        </button>
      </div>

      <div className="bg-slate-800 p-4 rounded-lg shadow-lg w-full max-w-md mb-6">
        <h2 className="font-semibold mb-2 text-lg">Grant Access</h2>
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Record ID"
          onChange={(e) => setRecordId(e.target.value)}
        />
        <button className="bg-yellow-600 px-4 py-2 rounded w-full" onClick={grantAccess}>
          Grant Access
        </button>
      </div>

      <div className="bg-slate-800 p-4 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="font-semibold mb-2 text-lg">View Data (Authorized Only)</h2>
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Record ID"
          onChange={(e) => setRecordId(e.target.value)}
        />
        <button className="bg-indigo-600 px-4 py-2 rounded w-full mb-2" onClick={viewData}>
          View Data
        </button>
        {result && <p className="mt-2 break-words">📄 Data Hash: {result}</p>}
      </div>
    </div>
  );
}
