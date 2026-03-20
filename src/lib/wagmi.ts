import { createConfig, http } from 'wagmi';
import { base } from 'wagmi/chains';
import { coinbaseWallet, metaMask, injected } from 'wagmi/connectors';
import type { QueryClient } from '@tanstack/react-query';

export const activeChain = base;

export const config = createConfig({
  chains: [activeChain],
  connectors: [
    coinbaseWallet({
      appName: 'GM Daily on Base',
      preference: 'all',
    }),
    metaMask({
      dappMetadata: {
        name: 'GM Daily on Base',
      },
    }),
    injected({ target: 'phantom' }),
    injected({ target: 'rabby' }),
    injected({ target: 'trust' }),
  ],
  transports: {
    [activeChain.id]: http(),
  },
});
