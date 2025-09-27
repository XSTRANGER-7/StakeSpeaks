import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');

    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }

    // In a real implementation, you would query your database or blockchain
    // For demo purposes, we'll return mock data
    const stats = {
      totalEarned: '125.50',
      sessionsAttended: 8,
      sessionsHosted: 3,
      usdcBalance: '250.00',
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}