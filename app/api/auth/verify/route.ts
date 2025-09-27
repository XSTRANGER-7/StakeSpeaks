import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData, verifySignature } from '@/lib/auth';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { message, signature, address } = await request.json();
    const session = await getIronSession<SessionData>(cookies(), sessionOptions);

    if (!session.nonce) {
      return NextResponse.json({ error: 'No nonce found' }, { status: 400 });
    }

    const isValid = await verifySignature(message, signature, address);
    
    if (isValid) {
      session.address = address;
      session.chainId = 137; // Polygon
      session.isLoggedIn = true;
      session.nonce = undefined; // Clear nonce after use
      await session.save();

      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
  } catch (error) {
    console.error('Error verifying signature:', error);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}