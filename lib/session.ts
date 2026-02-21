import { getIronSession, IronSession, IronSessionData } from 'iron-session';
import { cookies } from 'next/headers';

export const sessionOptions = {
  password: process.env.SESSION_SECRET as string,
  cookieName: 'doomscroller-session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};

export interface SessionData extends IronSessionData {
  youtube?: { accessToken: string; refreshToken?: string };
}

export function getSession(): Promise<IronSession<SessionData>> {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    throw new Error('SESSION_SECRET environment variable must be set and be at least 32 characters long.');
  }
  return getIronSession<SessionData>(cookies(), sessionOptions);
}
