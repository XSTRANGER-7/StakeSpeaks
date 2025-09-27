import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json();

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    // In a real implementation, you would generate an Agora RTC token
    // using the Agora server SDK with your app ID, certificate, and channel name
    
    const mockToken = `agora_token_${sessionId}_${Date.now()}`;
    
    return NextResponse.json({ 
      token: mockToken,
      channelName: `session_${sessionId}`,
      uid: Math.floor(Math.random() * 10000),
    });
  } catch (error) {
    console.error('Error generating Agora token:', error);
    return NextResponse.json({ error: 'Failed to generate token' }, { status: 500 });
  }
}