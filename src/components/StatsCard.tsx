'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useGMStats } from '@/hooks/useGMStats';

export function StatsCard() {
  const { address, isConnected } = useAccount();
  const { stats } = useGMStats(address);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isConnected) {
    return null;
  }

  const formatDate = (timestamp: number): string => {
    if (!timestamp) return 'Never';
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Your GM Stats
        </h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
            <div className="text-3xl font-bold text-blue-600">{stats.totalGMs}</div>
            <div className="text-sm text-gray-600 mt-1">Total GMs</div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
            <div className="text-3xl font-bold text-orange-600 flex items-center gap-1">
              {stats.currentStreak}
              {stats.currentStreak > 0 && <span className="text-2xl">🔥</span>}
            </div>
            <div className="text-sm text-gray-600 mt-1">Day Streak</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="text-sm text-gray-600">Last GM</div>
          <div className="text-lg font-semibold text-gray-900 mt-1">
            {formatDate(stats.lastGMTimestamp)}
          </div>
        </div>

        {stats.transactions.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Recent Transactions
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {stats.transactions.slice(0, 5).map((tx) => (
                <div
                  key={tx.hash}
                  className="flex items-center justify-between text-xs bg-gray-50 rounded-lg p-2"
                >
                  <span className="text-gray-600">{formatDate(tx.timestamp)}</span>
                  <a
                    href={`https://basescan.org/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-mono"
                  >
                    {tx.hash.slice(0, 6)}...{tx.hash.slice(-4)}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
