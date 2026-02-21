import { getSession } from '@/lib/session';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const session = await getSession();
    session.youtube = undefined;
    await session.save();
    return NextResponse.json({ message: 'Successfully disconnected from YouTube.' });
  } catch (error) {
    console.error('Error disconnecting from YouTube:', error);
    return NextResponse.json({ error: 'Failed to disconnect.' }, { status: 500 });
  }
}
