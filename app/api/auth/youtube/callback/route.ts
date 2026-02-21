import { getGoogleAuthClient } from '@/lib/google';
import { getSession } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json({ error: 'Authorization code not found.' }, { status: 400 });
  }

  try {
    const oauth2Client = getGoogleAuthClient();
    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.access_token) {
      throw new Error('Failed to retrieve access token.');
    }

    const session = await getSession();
    session.youtube = {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token || undefined,
    };
    await session.save();

    // Redirect to the home page after successful authentication
    const appUrl = process.env.APP_URL || '/';
    return NextResponse.redirect(appUrl);
  } catch (error) {
    console.error('YouTube OAuth callback error:', error);
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 500 });
  }
}
