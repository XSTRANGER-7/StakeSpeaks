import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { polygon, polygonMumbai } from 'wagmi/chains';

export const wagmiConfig = getDefaultConfig({
  appName: 'SpeakStake',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'your-project-id',
  chains: [polygon, polygonMumbai],
  ssr: false,
});

export const chains = [polygon, polygonMumbai];