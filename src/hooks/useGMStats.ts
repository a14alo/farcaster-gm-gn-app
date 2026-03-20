'use client';

import { useState, useEffect } from 'react';
import type { Address } from 'viem';
import type { GMStats } from '@/app/types/api';

const STORAGE_KEY = 'gm_daily_stats';

export function useGMStats(address: Address | undefined) {
  const [stats, setStats] = useState<GMStats>({
    totalGMs: 0,
    currentStreak: 0,
    lastGMTimestamp: 0,
    transactions: [],
  });

  useEffect(() => {
    if (!address) return;

    const key = `${STORAGE_KEY}_${address}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        setStats(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored stats:', error);
      }
    }
  }, [address]);

  const updateStats = (txHash: string): void => {
    if (!address) return;

    const now = Date.now();
    const dayInMs = 24 * 60 * 60 * 1000;
    const timeSinceLastGM = now - stats.lastGMTimestamp;

    let newStreak = stats.currentStreak;
    if (timeSinceLastGM > dayInMs * 2) {
      newStreak = 1;
    } else if (timeSinceLastGM > dayInMs) {
      newStreak = stats.currentStreak + 1;
    } else {
      newStreak = stats.currentStreak;
    }

    const newStats: GMStats = {
      totalGMs: stats.totalGMs + 1,
      currentStreak: newStreak,
      lastGMTimestamp: now,
      transactions: [
        {
          hash: txHash,
          timestamp: now,
          from: address,
        },
        ...stats.transactions,
      ].slice(0, 50),
    };

    setStats(newStats);
    const key = `${STORAGE_KEY}_${address}`;
    localStorage.setItem(key, JSON.stringify(newStats));
  };

  const canGMToday = (): boolean => {
    const now = Date.now();
    const dayInMs = 24 * 60 * 60 * 1000;
    const timeSinceLastGM = now - stats.lastGMTimestamp;
    return timeSinceLastGM >= dayInMs;
  };

  const getTimeUntilNextGM = (): number => {
    if (canGMToday()) return 0;
    const dayInMs = 24 * 60 * 60 * 1000;
    const timeSinceLastGM = Date.now() - stats.lastGMTimestamp;
    return dayInMs - timeSinceLastGM;
  };

  return {
    stats,
    updateStats,
    canGMToday,
    getTimeUntilNextGM,
  };
}
