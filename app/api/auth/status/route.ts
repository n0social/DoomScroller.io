import { getGoogleAuthClient } from '@/lib/google';
import { getSession } from '@/lib/session';
import { google } from 'googleapis';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getSession();
  const youtubeToken = session.youtube?.accessToken;

  if (!youtubeToken) {
    return NextResponse.json({ youtube: { isConnected: false } });
  }

  try {
    const oauth2Client = getGoogleAuthClient();
    oauth2Client.setCredentials({ access_token: youtubeToken });

    const people = google.people({ version: 'v1', auth: oauth2Client });
    const { data } = await people.people.get({
      resourceName: 'people/me',
      personFields: 'names',
    });

    const userName = data.names?.[0]?.displayName || 'Unknown User';

    return NextResponse.json({ youtube: { isConnected: true, name: userName } });
  } catch (error) {
    console.error('Error fetching YouTube user status:', error);
    // If the token is invalid, clear it from the session
    session.youtube = undefined;
    await session.save();
    return NextResponse.json({ youtube: { isConnected: false } });
  }
}
