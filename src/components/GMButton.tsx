'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useGMContract } from '@/hooks/useGMContract';
import { useGMStats } from '@/hooks/useGMStats';
import { sdk } from '@farcaster/miniapp-sdk';

export function GMButton() {
  const { address, isConnected } = useAccount();
  const { sayGM, isPending, isConfirming, isConfirmed, hash, error } = useGMContract();
  const { stats, updateStats, canGMToday, getTimeUntilNextGM } = useGMStats(address);
  const [mounted, setMounted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isConfirmed && hash) {
      updateStats(hash);
      sdk.haptics.notificationOccurred('success').catch(() => {});
    }
  }, [isConfirmed, hash]);

  useEffect(() => {
    if (!canGMToday()) {
      const interval = setInterval(() => {
        const ms = getTimeUntilNextGM();
        const hours = Math.floor(ms / (1000 * 60 * 60));
        const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
        setTimeRemaining(`${hours}h ${minutes}m`);
      }, 60000);

      const ms = getTimeUntilNextGM();
      const hours = Math.floor(ms / (1000 * 60 * 60));
      const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
      setTimeRemaining(`${hours}h ${minutes}m`);

      return () => clearInterval(interval);
    }
  }, [canGMToday, getTimeUntilNextGM]);

  if (!mounted || !isConnected) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8">
        <div className="text-gray-500 text-center">
          Connect your wallet to start sending daily GMs on Base
        </div>
      </div>
    );
  }

  const handleGM = (): void => {
    if (!canGMToday()) return;
    sdk.haptics.impactOccurred('medium').catch(() => {});
    sayGM();
  };

  const isDisabled = !canGMToday() || isPending || isConfirming;

  return (
    <div className="flex flex-col items-center justify-center gap-6 w-full max-w-md mx-auto p-6">
      <button
        onClick={handleGM}
        disabled={isDisabled}
        className={`
          relative w-48 h-48 rounded-full text-6xl font-bold
          transition-all duration-300 ease-out
          ${
            isDisabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl'
          }
        `}
        type="button"
      >
        {isPending || isConfirming ? (
          <div className="flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          'gm'
        )}
      </button>

      {!canGMToday() && !isPending && !isConfirming && (
        <div className="text-center text-gray-600">
          <p className="text-sm">Already GM'd today! 🎉</p>
          <p className="text-xs mt-1">Next GM in {timeRemaining}</p>
        </div>
      )}

      {isConfirmed && (
        <div className="text-center text-green-600 font-semibold animate-bounce">
          ✨ GM sent successfully! ✨
        </div>
      )}

      {error && (
        <div className="text-center text-red-600 text-sm max-w-xs">
          Error: {error.message}
        </div>
      )}
    </div>
  );
}
