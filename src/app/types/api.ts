import { setOnchainKitConfig } from '@coinbase/onchainkit';
import type { Address } from 'viem';
import { ONCHAINKIT_API_KEY, ONCHAINKIT_PROJECT_ID } from '../config/onchainkit';

setOnchainKitConfig({
  apiKey: ONCHAINKIT_API_KEY,
  projectId: ONCHAINKIT_PROJECT_ID,
});

export const ONCHAINKIT_API_CONFIG = Object.freeze({
  apiKey: ONCHAINKIT_API_KEY,
  projectId: ONCHAINKIT_PROJECT_ID,
});

export const ONCHAINKIT_API_HEADERS = Object.freeze({
  'cb-api-key': ONCHAINKIT_API_KEY,
  'cb-project-id': ONCHAINKIT_PROJECT_ID,
});

export type GMTransaction = {
  hash: string;
  timestamp: number;
  from: Address;
};

export type GMStats = {
  totalGMs: number;
  currentStreak: number;
  lastGMTimestamp: number;
  transactions: GMTransaction[];
};
