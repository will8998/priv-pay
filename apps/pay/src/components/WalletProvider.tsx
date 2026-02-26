'use client';

import { Connection, PublicKey, Transaction } from '@solana/web3.js';
import { createContext, useContext, ReactNode, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { type SolanaNetwork, getRpcUrl } from '@/lib/network-config';

// Phantom provider interface (window.phantom.solana)
interface PhantomProvider {
  isPhantom: boolean;
  publicKey: { toBase58(): string; toBytes(): Uint8Array } | null;
  isConnected: boolean;
  connect(opts?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: { toBase58(): string; toBytes(): Uint8Array } }>;
  disconnect(): Promise<void>;
  signTransaction(tx: Transaction): Promise<Transaction>;
  signAllTransactions(txs: Transaction[]): Promise<Transaction[]>;
  on(event: string, cb: (...args: unknown[]) => void): void;
  off(event: string, cb: (...args: unknown[]) => void): void;
}

interface WalletContextState {
  connection: Connection;
  connected: boolean;
  connecting: boolean;
  publicKey: PublicKey | null;
  signTransaction: ((tx: Transaction) => Promise<Transaction>) | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  phantomInstalled: boolean;
}

const WalletContext = createContext<WalletContextState | null>(null);

const CONNECT_TIMEOUT_MS = 15_000;

function getPhantom(): PhantomProvider | null {
  if (typeof window === 'undefined') return null;
  const phantom = (window as unknown as { phantom?: { solana?: PhantomProvider } }).phantom?.solana;
  if (phantom?.isPhantom) return phantom;
  // Fallback: some Phantom versions inject directly on window.solana
  const solana = (window as unknown as { solana?: PhantomProvider }).solana;
  if (solana?.isPhantom) return solana;
  return null;
}

function isMobile(): boolean {
  return typeof window !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function connectWithTimeout(provider: PhantomProvider, opts?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: { toBase58(): string; toBytes(): Uint8Array } }> {
  return Promise.race([
    provider.connect(opts),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(
        'Connection timed out. Make sure Phantom is unlocked and check for a popup.'
      )), CONNECT_TIMEOUT_MS)
    ),
  ]);
}

export function WalletContextProvider({ children }: { children: ReactNode }) {
  // Helper to get current network from sessionStorage
  function getCurrentNetwork(): SolanaNetwork {
    if (typeof window === 'undefined') return 'devnet';
    const stored = sessionStorage.getItem('priv_network');
    if (stored === 'devnet' || stored === 'testnet' || stored === 'mainnet-beta') return stored;
    return 'devnet';
  }

  const [currentNetwork, setCurrentNetwork] = useState<SolanaNetwork>(getCurrentNetwork);
  const connection = useMemo(() => new Connection(getRpcUrl(currentNetwork), 'confirmed'), [currentNetwork]);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [publicKey, setPublicKey] = useState<PublicKey | null>(null);
  const [phantomInstalled, setPhantomInstalled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const providerRef = useRef<PhantomProvider | null>(null);

  // Listen for network changes in sessionStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const newNetwork = getCurrentNetwork();
      setCurrentNetwork(newNetwork);
    };
    window.addEventListener('storage', handleStorageChange);
    // Also poll sessionStorage since storage event doesn't fire for same-tab changes
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Hydration guard + detect Phantom + eager reconnect
  useEffect(() => {
    setMounted(true);
    const provider = getPhantom();
    providerRef.current = provider;
    setPhantomInstalled(!!provider);

    if (!provider) return;

    // Sync state if Phantom is already connected
    if (provider.isConnected && provider.publicKey) {
      const pk = new PublicKey(provider.publicKey.toBytes());
      setPublicKey(pk);
      setConnected(true);
    } else {
      // Try silent reconnect for previously-approved dApps.
      // { onlyIfTrusted: true } resolves immediately if approved, rejects otherwise.
      provider.connect({ onlyIfTrusted: true })
        .then(resp => {
          const pk = new PublicKey(resp.publicKey.toBytes());
          setPublicKey(pk);
          setConnected(true);
        })
        .catch(() => {
          // Not previously approved — user will click the button
        });
    }

    // Listen for connect event (fires on auto-reconnect)
    const handleConnect = (connectedPublicKey: unknown) => {
      if (connectedPublicKey && typeof (connectedPublicKey as { toBytes: () => Uint8Array }).toBytes === 'function') {
        const pk = new PublicKey((connectedPublicKey as { toBytes: () => Uint8Array }).toBytes());
        setPublicKey(pk);
        setConnected(true);
      }
    };

    // Listen for account changes
    const handleAccountChanged = (newPublicKey: unknown) => {
      if (newPublicKey && typeof (newPublicKey as { toBytes: () => Uint8Array }).toBytes === 'function') {
        const pk = new PublicKey((newPublicKey as { toBytes: () => Uint8Array }).toBytes());
        setPublicKey(pk);
        setConnected(true);
      } else {
        setPublicKey(null);
        setConnected(false);
      }
    };

    const handleDisconnect = () => {
      setPublicKey(null);
      setConnected(false);
    };

    provider.on('connect', handleConnect);
    provider.on('accountChanged', handleAccountChanged);
    provider.on('disconnect', handleDisconnect);

    return () => {
      provider.off('connect', handleConnect);
      provider.off('accountChanged', handleAccountChanged);
      provider.off('disconnect', handleDisconnect);
    };
  }, []);

  const connect = useCallback(async () => {
    const provider = providerRef.current ?? getPhantom();
    if (!provider) {
      if (isMobile()) {
        window.location.href = `https://phantom.app/ul/browse/${encodeURIComponent(window.location.href)}?ref=${encodeURIComponent(window.location.origin)}`;
      } else {
        window.open('https://phantom.app/', '_blank');
      }
      return;
    }
    providerRef.current = provider;

    try {
      setConnecting(true);
      const resp = await connectWithTimeout(provider);
      const pk = new PublicKey(resp.publicKey.toBytes());
      setPublicKey(pk);
      setConnected(true);
    } catch (err) {
      console.error('Phantom connect error:', err);
      setPublicKey(null);
      setConnected(false);
      throw err;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(async () => {
    const provider = providerRef.current;
    if (provider) {
      try {
        await provider.disconnect();
      } catch (err) {
        console.error('Phantom disconnect error:', err);
      }
    }
    setPublicKey(null);
    setConnected(false);
  }, []);

  const signTransaction = useMemo(() => {
    if (!connected || !providerRef.current) return null;
    return async (tx: Transaction): Promise<Transaction> => {
      const provider = providerRef.current;
      if (!provider) throw new Error('Wallet not connected');
      return provider.signTransaction(tx);
    };
  }, [connected]);

  const value = useMemo<WalletContextState>(() => ({
    connection,
    connected,
    connecting,
    publicKey,
    signTransaction,
    connect,
    disconnect,
    phantomInstalled,
  }), [connection, connected, connecting, publicKey, signTransaction, connect, disconnect, phantomInstalled]);

  if (!mounted) {
    const placeholder: WalletContextState = {
      connection,
      connected: false,
      connecting: false,
      publicKey: null,
      signTransaction: null,
      connect: async () => {},
      disconnect: async () => {},
      phantomInstalled: false,
    };
    return (
      <WalletContext.Provider value={placeholder}>
        {children}
      </WalletContext.Provider>
    );
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletContextProvider');
  return ctx;
}

export function useConnection() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useConnection must be used within WalletContextProvider');
  return { connection: ctx.connection };
}
