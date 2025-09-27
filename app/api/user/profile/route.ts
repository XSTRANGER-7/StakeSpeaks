import { NextRequest, NextResponse } from 'next/server';
import { uploadSessionMetadata } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { address, displayName, bio, twitter, linkedin } = await request.json();

    if (!address || !displayName) {
      return NextResponse.json({ error: 'Address and display name are required' }, { status: 400 });
    }

    // Store user profile on Filecoin via Web3.Storage
    const profileData = {
      address,
      displayName,
      bio: bio || '',
      twitter: twitter || '',
      linkedin: linkedin || '',
      createdAt: new Date().toISOString(),
    };

    // In a production app, you'd store this in a more structured way
    // For now, we'll just simulate storing it
    const profileUrl = await uploadSessionMetadata({
      title: `Profile: ${displayName}`,
      description: bio || '',
      speaker: address,
      tags: ['profile'],
    });

    return NextResponse.json({ 
      success: true, 
      profileUrl,
      profile: profileData 
    });
  } catch (error) {
    console.error('Error saving profile:', error);
    return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 });
  }
}