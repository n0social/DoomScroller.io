import { OAuth2Client } from 'google-auth-library';

export function getGoogleAuthClient(): OAuth2Client {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = `${process.env.APP_URL}/api/auth/youtube/callback`;

  if (!clientId || !clientSecret) {
    throw new Error('Google OAuth credentials are not configured in environment variables.');
  }

  return new OAuth2Client(clientId, clientSecret, redirectUri);
}
