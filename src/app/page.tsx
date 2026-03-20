'use client'
import { useEffect } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { WalletConnect } from '@/components/WalletConnect';
import { GMButton } from '@/components/GMButton';
import { StatsCard } from '@/components/StatsCard';
import { useAddMiniApp } from "@/hooks/useAddMiniApp";
import { useQuickAuth } from "@/hooks/useQuickAuth";
import { useIsInFarcaster } from "@/hooks/useIsInFarcaster";

export default function HomePage() {
    const { addMiniApp } = useAddMiniApp();
    const isInFarcaster = useIsInFarcaster()
    useQuickAuth(isInFarcaster)
    useEffect(() => {
      const tryAddMiniApp = async () => {
        try {
          await addMiniApp()
        } catch (error) {
          console.error('Failed to add mini app:', error)
        }

      }

    

      tryAddMiniApp()
    }, [addMiniApp])
    useEffect(() => {
      const initializeFarcaster = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 100))
          
          if (document.readyState !== 'complete') {
            await new Promise<void>(resolve => {
              if (document.readyState === 'complete') {
                resolve()
              } else {
                window.addEventListener('load', () => resolve(), { once: true })
              }

            })
          }

    

          await sdk.actions.ready()
          console.log('Farcaster SDK initialized successfully - app fully loaded')
        } catch (error) {
          console.error('Failed to initialize Farcaster SDK:', error)
          
          setTimeout(async () => {
            try {
              await sdk.actions.ready()
              console.log('Farcaster SDK initialized on retry')
            } catch (retryError) {
              console.error('Farcaster SDK retry failed:', retryError)
            }

          }, 1000)
        }

      }

    

      initializeFarcaster()
    }, [])
  useEffect(() => {
    sdk.actions.ready({ disableNativeGestures: false });
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center p-4 pt-20 pb-8">
      <WalletConnect />

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-8">
        <div className="text-center mb-4">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            GM Daily
          </h1>
          <p className="text-gray-600 text-lg">
            Send your daily gm on Base ⛓️
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Each GM costs ~$0.01 in gas
          </p>
        </div>

        <GMButton />

        <StatsCard />

        <div className="bg-white rounded-xl p-4 shadow-lg max-w-md w-full">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">How it works</h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• Connect your wallet to Base network</li>
            <li>• Tap the GM button once per day</li>
            <li>• Build your streak by GM'ing daily</li>
            <li>• Your stats are saved locally in your browser</li>
            <li>• Each transaction is logged on Base blockchain</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
