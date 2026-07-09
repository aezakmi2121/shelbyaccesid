import { useState, useEffect, useCallback } from "react";
import { BrowserProvider } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface WalletState {
  address: string | null;
  isConnecting: boolean;
  error: string | null;
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    isConnecting: false,
    error: null,
  });

  const shortenAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const connect = useCallback(async () => {
    if (typeof window.ethereum === "undefined") {
      setState((s) => ({ ...s, error: "MetaMask not detected. Please install MetaMask." }));
      window.open("https://metamask.io/download/", "_blank");
      return;
    }

    setState((s) => ({ ...s, isConnecting: true, error: null }));

    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setState({ address: accounts[0], isConnecting: false, error: null });
    } catch (err: any) {
      setState({ address: null, isConnecting: false, error: err?.message || "Connection failed" });
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({ address: null, isConnecting: false, error: null });
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (typeof window.ethereum === "undefined") return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setState({ address: null, isConnecting: false, error: null });
      } else {
        setState((s) => ({ ...s, address: accounts[0] }));
      }
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
    };
  }, []);

  return {
    address: state.address,
    isConnecting: state.isConnecting,
    error: state.error,
    shortenedAddress: state.address ? shortenAddress(state.address) : null,
    connect,
    disconnect,
    isConnected: !!state.address,
  };
}
