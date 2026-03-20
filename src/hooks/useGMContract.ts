'use client';

import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseAbi } from 'viem';
import type { Address } from 'viem';

const GM_CONTRACT_ADDRESS: Address = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0';

const GM_ABI = parseAbi([
  'function sayGM() external',
  'function lastGM(address) external view returns (uint256)',
  'function totalGMs(address) external view returns (uint256)',
  'event GMSaid(address indexed user, uint256 timestamp)',
]);

export function useGMContract() {
  const {
    writeContract,
    data: hash,
    isPending,
    error,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  const sayGM = (): void => {
    writeContract({
      address: GM_CONTRACT_ADDRESS,
      abi: GM_ABI,
      functionName: 'sayGM',
    });
  };

  return {
    sayGM,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}
