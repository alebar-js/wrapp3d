import { NextApiRequest, NextApiResponse } from 'next';
import NextAuth, { NextAuthOptions } from 'next-auth';
import Spotify, { SpotifyProfile } from 'next-auth/providers/spotify';

const options: NextAuthOptions = {
  providers: [
    Spotify({
      clientId: process.env.SPOTIFY_CLIENT_ID || '',
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET || '',
      authorization: {
        params: {
          scope:
            'user-read-private user-read-email user-read-playback-position user-top-read user-read-recently-played',
        },
      },
      profile: (profile: SpotifyProfile) => {
        return {
          id: profile.id,
          name: profile.display_name,
          email: profile.email,
          image: profile.images?.[0]?.url,
        };
      },
    }),
  ],
  // next-auth's debug logger dumps the whole provider object — clientId and
  // clientSecret included — on every sign-in. Opt in explicitly, never by
  // default, and never in a shared environment.
  debug: process.env.NEXTAUTH_DEBUG === 'true',
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    jwt: async ({ token, account, user }) => {
      if (account?.refresh_token) {
        token.refreshToken = account.refresh_token;
      }
      return token;
    },
    // No session callback: the session is readable by browser JS, so the token
    // must not be copied onto it. API routes read it via lib/withSpotify.
  },
};

const handler = (req: NextApiRequest, res: NextApiResponse) =>
  NextAuth(req, res, options);

export default handler;
