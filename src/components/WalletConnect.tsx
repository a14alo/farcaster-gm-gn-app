'use client';

import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { sdk } from '@farcaster/miniapp-sdk';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [mounted, setMounted] = useState(false);
  const [farcasterUsername, setFarcasterUsername] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadFarcasterContext(): Promise<void> {
      try {
        await sdk.actions.ready();
        const context = await sdk.context;
        if (!cancelled) {
          setFarcasterUsername(context?.user?.username ?? null);
        }
      } catch (error) {
        if (!cancelled) {
          setFarcasterUsername(null);
        }
      }
    }

    loadFarcasterContext();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!mounted) {
    return (
      <div className="fixed top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg">
        <div className="w-24 h-6 bg-gray-200 animate-pulse rounded" />
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="fixed top-4 right-4 flex gap-2">
        {connectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect({ connector })}
            className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg text-sm"
            type="button"
          >
            Connect {connector.name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-4 flex items-center gap-3">
      <div className="bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="font-mono text-sm text-gray-900">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </span>
        {farcasterUsername && (
          <span className="text-purple-600 text-sm font-semibold">
            @{farcasterUsername}
          </span>
        )}
      </div>
      <button
        onClick={() => disconnect()}
        className="bg-red-500 text-white px-3 py-2 rounded-full text-sm hover:bg-red-600 transition-colors shadow-lg"
        type="button"
      >
        Disconnect
      </button>
    </div>
  );
}
