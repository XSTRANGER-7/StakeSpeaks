import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    // In a real implementation, you would query the blockchain or your database
    // For demo purposes, we'll return mock session data
    const mockSessions = [
      {
        id: 1,
        speaker: '0x742d35Cc6635C0532925a3b8D96FaB85e5Aa4131',
        title: 'DeFi Revolution: Building the Future of Finance',
        description: 'Exploring the latest developments in decentralized finance and their impact on traditional banking.',
        startTime: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
        endTime: Math.floor(Date.now() / 1000) + 7200, // 2 hours from now
        stakeAmount: '25000000', // 25 USDC (6 decimals)
        totalStaked: '200000000', // 200 USDC
        totalSuperChats: '50000000', // 50 USDC
        isActive: false,
        isEnded: false,
        attendeeCount: 8,
      },
      {
        id: 2,
        speaker: '0x8ba1f109551bD432803012645Hac136c82F7F',
        title: 'Web3 Development Best Practices',
        description: 'Learn essential patterns and security considerations for building robust Web3 applications.',
        startTime: Math.floor(Date.now() / 1000) - 1800, // 30 minutes ago
        endTime: Math.floor(Date.now() / 1000) + 1800, // 30 minutes from now
        stakeAmount: '15000000', // 15 USDC
        totalStaked: '120000000', // 120 USDC
        totalSuperChats: '35000000', // 35 USDC
        isActive: true,
        isEnded: false,
        attendeeCount: 12,
      },
      {
        id: 3,
        speaker: '0x456def789ghi012jkl345mno678pqr901stu234',
        title: 'NFT Marketplace Strategies',
        description: 'Strategies for success in the competitive NFT marketplace landscape.',
        startTime: Math.floor(Date.now() / 1000) - 7200, // 2 hours ago
        endTime: Math.floor(Date.now() / 1000) - 3600, // 1 hour ago
        stakeAmount: '30000000', // 30 USDC
        totalStaked: '300000000', // 300 USDC
        totalSuperChats: '75000000', // 75 USDC
        isActive: false,
        isEnded: true,
        attendeeCount: 15,
      },
    ];

    return NextResponse.json({ sessions: mockSessions });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
  }
}