import { getGoogleAuthClient } from '@/lib/google';
import { getSession } from '@/lib/session';
import { google } from 'googleapis';
import { NextResponse, NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const pageToken = searchParams.get('pageToken');

  const session = await getSession();
  const youtubeToken = session.youtube?.accessToken;

  if (!youtubeToken) {
    return NextResponse.json({ error: 'User not authenticated for YouTube' }, { status: 401 });
  }

  try {
    const oauth2Client = getGoogleAuthClient();
    oauth2Client.setCredentials({ access_token: youtubeToken });

    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

    const response = await youtube.activities.list({
      part: ['snippet', 'contentDetails'],
      mine: true,
      maxResults: 25,
      pageToken: pageToken || undefined,
    });

    const videos = response.data.items?.filter(item => item.snippet?.type === 'upload' && item.contentDetails?.upload?.videoId)
      .map(item => ({
        id: item.contentDetails!.upload!.videoId!,
        title: item.snippet!.title!,
        thumbnail: item.snippet!.thumbnails!.high!.url!,
        channelTitle: item.snippet!.channelTitle!,
        publishedAt: item.snippet!.publishedAt!,
        platform: 'YouTube',
      }));

    return NextResponse.json({ videos, nextPageToken: response.data.nextPageToken });

  } catch (error: any) {
    console.error('Error fetching YouTube feed:', error);
    // Check if the error is due to an expired or revoked token
    if (error.response?.status === 401) {
        session.youtube = undefined;
        await session.save();
        return NextResponse.json({ error: 'YouTube token is invalid. Please reconnect.', needsReconnection: true }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to fetch YouTube feed' }, { status: 500 });
  }
}
