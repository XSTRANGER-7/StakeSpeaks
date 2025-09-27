import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SpeakStake - Decentralized Speaker Platform',
  description: 'Stake to speak, engage with speakers, earn rewards in the decentralized speaking ecosystem.',
  keywords: 'decentralized, speaking, staking, web3, crypto, speakers',
  authors: [{ name: 'SpeakStake Team' }],
  openGraph: {
    title: 'SpeakStake - Decentralized Speaker Platform',
    description: 'Stake to speak, engage with speakers, earn rewards in the decentralized speaking ecosystem.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}