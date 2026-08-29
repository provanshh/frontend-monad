import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

const WalletContext = createContext();

export const MONAD_TESTNET_CONFIG = {
  chainId: '0x279f', // 10143 in hex
  chainName: 'Monad Testnet',
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  rpcUrls: ['https://testnet-rpc.monad.xyz'],
  blockExplorerUrls: ['https://testnet.monadexplorer.com'],
};

// Demo/Simulation key for instantaneous test without Metamask setup
const DEMO_ACCOUNTS = [
  {
    address: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    name: "Hunter-Alpha (Dev)",
    balance: "12.45",
  },
  {
    address: "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    name: "SecurityAuditor-99",
    balance: "5.80",
  },
  {
    address: "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
    name: "MonadCreator",
    balance: "25.00",
  }
];

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0.00');
  const [chainId, setChainId] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [txHistory, setTxHistory] = useState([
    {
      id: "tx-init-1",
      type: "Escrow Deposit",
      bountyId: 1,
      amount: "0.05 MON",
      hash: "0x3f7a18b9c62d88e041e523f990145efc71bba29007f311c84ec678a1bc1b4712",
      status: "Confirmed",
      timestamp: Date.now() - 600000
    }
  ]);

  // Check if ethereum is injected
  useEffect(() => {
    if (window.ethereum) {
      const initProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(initProvider);

      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          fetchBalance(accounts[0], initProvider);
        } else {
          setAccount(null);
          setBalance('0.00');
        }
      });

      window.ethereum.on('chainChanged', (_chainId) => {
        setChainId(parseInt(_chainId, 16));
        window.location.reload();
      });
    } else {
      // Default to demo mode if no wallet detected
      enableDemoWallet(0);
    }
  }, []);

  const fetchBalance = async (addr, prov) => {
    try {
      const bal = await prov.getBalance(addr);
      setBalance(parseFloat(ethers.formatEther(bal)).toFixed(4));
    } catch (e) {
      console.warn("Could not fetch balance:", e);
      setBalance('2.50'); // fallback display
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      // Enable instant demo mode
      enableDemoWallet(0);
      return;
    }

    setIsConnecting(true);
    try {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send("eth_requestAccounts", []);
      const _signer = await browserProvider.getSigner();
      const network = await browserProvider.getNetwork();

      setProvider(browserProvider);
      setSigner(_signer);
      setAccount(accounts[0]);
      setChainId(Number(network.chainId));
      setIsDemoMode(false);
      await fetchBalance(accounts[0], browserProvider);

      // Check if on Monad Testnet
      if (Number(network.chainId) !== 10143) {
        await switchToMonadTestnet();
      }
    } catch (err) {
      console.error("Wallet connection failed:", err);
      // Fallback to demo mode so user isn't blocked
      enableDemoWallet(0);
    } finally {
      setIsConnecting(false);
    }
  };

  const switchToMonadTestnet = async () => {
    if (!window.ethereum) return;
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: MONAD_TESTNET_CONFIG.chainId }],
      });
    } catch (switchError) {
      // If chain not added, request add
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [MONAD_TESTNET_CONFIG],
          });
        } catch (addError) {
          console.error("Failed to add Monad Testnet:", addError);
        }
      }
    }
  };

  const enableDemoWallet = (index = 0) => {
    const demo = DEMO_ACCOUNTS[index] || DEMO_ACCOUNTS[0];
    setAccount(demo.address);
    setBalance(demo.balance);
    setChainId(10143);
    setIsDemoMode(true);
  };

  const recordTx = (tx) => {
    setTxHistory((prev) => [tx, ...prev]);
  };

  const formatAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <WalletContext.Provider
      value={{
        account,
        balance,
        chainId,
        isConnecting,
        isDemoMode,
        provider,
        signer,
        txHistory,
        connectWallet,
        enableDemoWallet,
        switchToMonadTestnet,
        recordTx,
        formatAddress,
        setBalance,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => useContext(WalletContext);
