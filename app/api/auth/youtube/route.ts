import { getGoogleAuthClient } from '@/lib/google';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const oauth2Client = getGoogleAuthClient();

    const authorizeUrl = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: [
        'https://www.googleapis.com/auth/youtube.readonly',
        'https://www.googleapis.com/auth/userinfo.profile',
      ],
      prompt: 'consent',
    });

    return NextResponse.json({ url: authorizeUrl });
  } catch (error) {
    console.error('Error generating YouTube auth URL:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: 'Failed to generate auth URL', details: errorMessage }, { status: 500 });
  }
}
